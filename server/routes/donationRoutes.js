// routes/donations.js
const express = require("express");
const router = express.Router();
const axios = require("axios");
const Donation = require("../models/Donation");
const Message = require("../models/Message");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const authMiddleware = require("../middleware/authMiddleware");
const upload = multer({ dest: "uploads/" }); // configure image upload path
dotenv = require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.VITE_GROQ_API });
const SERVER = `http://localhost:5678/api`;

router.get("/getTags", async (req, res) => {
  const sentence = req.query.sentence;

  if (!sentence) {
    return res.status(400).send("Sentence query parameter is required");
  }

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `I'll give you a sentence, generate around 20 tags out of it(tags from sentence and also the related domains and subjects in real life, like "suggestions based on your tags") and send me just the tags values with comma separated. Don't send anything else and don't format the response. Here is the sentence: ${sentence}`,
        },
      ],
      model: "llama3-8b-8192",
    });

    const tags = completion.choices[0]?.message?.content || "";
    res.send(tags);
  } catch (error) {
    console.error("Error generating tags:", error);
    res.status(500).send("Error generating tags");
  }
});

router.get("/userdonations", authMiddleware, async (req, res) => {
  // const email = req.params.email
  console.log("in emial");
  try {
    console.log(req.user.id);
    const donations = await Donation.find({ userId: req.user.id });
    res.json(donations);
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({ error: "Error fetching donations" });
  }
});

router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find();
    // console.log('/ lo donations:\n', donations)
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post(
  "/upload",
  upload.single("image"),
  authMiddleware,
  async (req, res) => {
    const {
      title,
      description,
      donorName,
      email,
      phone,
      type,
      category,
      location,
    } = req.body;
    const imageFile = req.file;

    console.log("Received upload request with the following data:");
    console.log("Title:", title);
    console.log("Description:", description);
    console.log("Student Name:", donorName);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Type:", type); // Check if type is being received
    console.log("Category:", category);
    console.log("Location:", location);

    try {
      let imageBase64 = null;

      if (imageFile) {
        // Convert image file to base64 string
        const imageBuffer = fs.readFileSync(imageFile.path);
        imageBase64 = imageBuffer.toString("base64");

        // Delete the uploaded file from the server
        fs.unlinkSync(imageFile.path);
      }

      const tagsResponse = await axios.get(`${SERVER}/donations/getTags`, {
        params: { sentence: title + " " + description },
      });

      const tags = tagsResponse.data.split(",").map((tag) => tag.trim());
      console.log("my tags:", tags);

      const userId = req.user.id;

      // Save donation with image as base64 string and generated tags
      const donation = new Donation({
        title,
        description,
        imageUrl: imageBase64
          ? `data:${imageFile.mimetype};base64,${imageBase64}`
          : null,
        donorName,
        email,
        userId,
        phone,
        type,
        tags, // Save the generated tags
        location,
      });

      await donation.save();
      res.status(201).send({ message: "Resource uploaded successfully!" });
    } catch (error) {
      console.error("Error uploading donation:", error);
      res.status(500).send({ message: "Failed to upload resource." });
    }
  }
);

router.get("/donation/:id", async (req, res) => {
  // console.log('in dontaion')
  try {
    const donation = await Donation.findOne({ _id: req.params.id });
    // console.log(donation)
    res.status(200).json(donation);
  } catch (error) {
    res.status(404).json({ error: "Donation not found" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Donation.findByIdAndDelete(id);
    res.status(200).json({ message: "Donation deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting donation", error });
  }
});

router.get("/:id/messages", async (req, res) => {
  try {
    const messages = await Message.find({ donationId: req.params.id }).sort({
      timestamp: 1,
    });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ error: "Error fetching messages" });
  }
});

router.post("/:id/messages", async (req, res) => {
  try {
    const newMessage = new Message({ ...req.body, donationId: req.params.id });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: "Error adding message" });
  }
});

module.exports = router;
