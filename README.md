🚀 MERN Stack Beginner Project
Welcome to my first MERN (MongoDB, Express, React, Node.js) stack application! This project was built to practice CRUD operations and understand how the frontend communicates with a backend server.
<img width="2048" height="1920" alt="image" src="https://github.com/user-attachments/assets/43ca5cd3-5494-454b-8f0c-3ac65c79cadf" />
Tech Stack
Frontend: React.js

Backend: Node.js & Express.js

Database: MongoDB

Tools: Postman (for API testing), Git

Gemini said
Since you're just starting out, a clean and professional README is a great way to show off what you've learned. It makes your code look "complete" and helps others (or your future self) understand how to run the project.

Here is a beginner-friendly template tailored for a MERN stack project with 5 APIs.

🚀 MERN Stack Beginner Project
Welcome to my first MERN (MongoDB, Express, React, Node.js) stack application! This project was built to practice CRUD operations and understand how the frontend communicates with a backend server.
MERN stack architecture diagram, AI generated
Getty Images

🛠️ Tech Stack
Frontend: React.js

Backend: Node.js & Express.js

Database: MongoDB

Tools: Postman (for API testing), Git

🛰️ API Endpoints
I have developed 5 core APIs to handle the data for this application. You can test these using tools like Postman.

Method	Endpoint	Description
GET	/api/items	Fetches all items from the database
POST	/api/items	Adds a new item to the collection
GET	/api/items/:id	Gets details of a single item by ID
PUT	/api/items/:id	Updates an existing item's information
DELETE	/api/items/:id	Removes an item from the database
🏁 Getting Started
1. Prerequisites
Make sure you have Node.js and npm installed on your machine.

2. Installation
Clone the repository and install the dependencies for both the backend and frontend:

Bash
# Install backend dependencies
npm install

# Move into frontend folder and install
cd client
npm install
3. Environment Variables
Create a .env file in the root directory and add your MongoDB connection string:

Plaintext
MONGO_URI=your_mongodb_connection_string_here
PORT=5000
4. Running the App
To start the development server:

Bash
# Run backend (from root)
npm run dev

# Run frontend (from /client)
npm start
📚 What I Learned
How to set up an Express server and handle routing.

Connecting a Node application to MongoDB using Mongoose.

The difference between Req.body and Req.params.

Using Axios to fetch data from the backend into React components.
