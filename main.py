import os
import random
import requests

# Define the URL of the upload endpoint
url = os.environ.get('UPLOAD_URL', 'http://localhost:5678/api/donations/upload')

# Define the subjects and types
subjects = {
    'CS': [
        'Artificial Intelligence',
        'Machine Learning',
        'Data Structures',
        'Algorithms',
        'Computer Networks',
        'Operating Systems',
        'Database Systems',
        'Software Engineering',
        'Cyber Security',
        'Cloud Computing'
    ],
    'Electrical': [
        'Circuit Analysis',
        'Electromagnetics',
        'Power Systems',
        'Control Systems',
        'Signal Processing',
        'Digital Electronics',
        'Analog Electronics',
        'Microprocessors',
        'Electrical Machines',
        'Renewable Energy'
    ],
    'Civil': [
        'Structural Analysis',
        'Geotechnical Engineering',
        'Transportation Engineering',
        'Environmental Engineering',
        'Construction Management',
        'Hydraulics',
        'Surveying',
        'Building Materials',
        'Concrete Technology',
        'Urban Planning'
    ],
    'Mechanical': [
        'Thermodynamics',
        'Fluid Mechanics',
        'Heat Transfer',
        'Machine Design',
        'Manufacturing Processes',
        'Dynamics',
        'Control Systems',
        'Materials Science',
        'Robotics',
        'Automotive Engineering'
    ],
    'Non-Engineering': [
        'Psychology',
        'Economics',
        'History',
        'Literature',
        'Philosophy',
        'Sociology',
        'Political Science',
        'Art',
        'Music',
        'Education'
    ]
}

types = ['Hardware', 'Software']

# Define the directory containing the images
image_directory = os.environ.get('IMAGE_DIR', './images')

# Get a list of all image files in the directory
image_files = [os.path.join(image_directory, f) for f in os.listdir(image_directory) if os.path.isfile(os.path.join(image_directory, f))]

# Define the authentication token
auth_token = os.environ.get('AUTH_TOKEN', 'YOUR_AUTH_TOKEN_HERE')

# Function to generate random data
def generate_random_data():
    domain = random.choice(list(subjects.keys()))
    title = random.choice(subjects[domain])
    description = f'This is a sample donation description for {title} in the domain of {domain}.'
    donor_name = 'John Doe'
    email = 'john.doe@example.com'
    phone = '123-456-7890'
    donation_type = random.choice(types)
    location = 'New York, NY'
    image_path = random.choice(image_files)
    
    return {
        'title': title,
        'description': description,
        'donorName': donor_name,
        'email': email,
        'phone': phone,
        'type': donation_type,
        'location': location,
        'image_path': image_path
    }

# Upload 5 random donations
for _ in range(10):
    data = generate_random_data()
    image_path = data.pop('image_path')
    
    # Open the image file in binary mode
    with open(image_path, 'rb') as image_file:
        # Define the files to be uploaded
        files = {
            'image': image_file
        }

        # Define the headers, including the authentication token
        headers = {
            'Authorization': f'Bearer {auth_token}'
        }

        # Send the POST request to the upload endpoint
        response = requests.post(url, data=data, files=files, headers=headers)

        # Check the response status code
        if response.status_code == 201:
            print(f'Donation for {data["title"]} uploaded successfully!')
        else:
            print(f'Failed to upload donation for {data["title"]}.')
            print('Status code:', response.status_code)
            print('Response:', response.text)