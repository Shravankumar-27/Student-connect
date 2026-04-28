# Student Connect

Student Connect is a full-stack web application designed to facilitate the exchange of hardware and software resources among students to support various educational causes.

## Features

- **Resource Sharing**: Upload details about hardware or software you want to donate or share.
- **Categorization**: Items are categorized into specific domains (e.g., Computer Science, Electrical, Civil) to make discovery easier.
- **AI-Powered Tags**: Automatically generates relevant tags for your donations using the Groq API and Llama 3 to enhance searchability.
- **Real-time Search**: Browse and search through available resources in the community.
- **User Authentication**: Secure user registration and login system.

## Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI Integration**: Groq SDK (Llama 3 model)

## Prerequisites

Before running the project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
- A [Groq API Key](https://console.groq.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/student-connect.git
cd student-connect
```

### 2. Backend Setup

Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory based on the provided template:

```bash
cp .env.example .env
```

Fill in your `.env` variables:
- `MONGO_URI`: Your MongoDB connection string.
- `JWT_SECRET`: A secret key for signing JSON Web Tokens.
- `VITE_GROQ_API`: Your Groq API key for tag generation.
- `PORT`: Server port (default is 5678).

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open a new terminal, navigate to the `client` directory, and install dependencies:

```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:

```bash
cp .env.example .env
```

Ensure `VITE_SERVER` points to your backend URL (e.g., `http://localhost:5678/api`).

Start the frontend development server:

```bash
npm run dev
```

### 4. Optional: Seed the Database

If you want to populate your database with dummy data, you can use the provided Python script:

1. Install Python `requests` library: `pip install requests`
2. Set up required environment variables:
   - `UPLOAD_URL` (e.g., `http://localhost:5678/api/donations/upload`)
   - `IMAGE_DIR` (path to a folder containing sample images)
   - `AUTH_TOKEN` (a valid JWT token from a logged-in user)
3. Run the script: `python main.py`

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License.
