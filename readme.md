# Password Manager Web Application (PassOP-Mongo)

A full-stack password management application that allows users to securely store, retrieve, edit, and delete credentials. Built using modern web technologies with a focus on performance, scalability, and clean architecture.

---

##  Features

- Add, view, edit, and delete passwords  
- Secure credential management  
- RESTful API integration  
- Real-time UI updates  
- Modular backend architecture  
- Persistent storage using MongoDB  

---

##  Tech Stack

Frontend:
- React (Vite)
- HTML, CSS, JavaScript  

Backend:
- Node.js  
- Express.js  

Database:
- MongoDB  

Tools:
- Git, GitHub  
- Postman (API testing)  

---

##  Project Structure

PassOP-Mongo/
│
├── frontend/        # React (Vite) UI
├── backend/         # Node.js + Express API
├── routes/          # API routes
├── models/          # Database logic
├── .env             # Environment variables
└── README.md

---

##  Installation & Setup

1. Clone the repository

git clone https://github.com/your-username/passop-mongo.git  
cd passop-mongo  

2. Install dependencies

Frontend:
cd frontend  
npm install  
npm run dev  

Backend:
cd backend  
npm install  
node index.js  

---

##  Environment Variables

Create a `.env` file in backend:

MONGO_URI=your_mongodb_connection_string  
DB_NAME=your_database_name  
PORT=3000  

---

## 🔗 API Endpoints

GET    /               -> Fetch all passwords  
POST   /add            -> Add new password  
PUT    /update/:id     -> Update password  
DELETE /delete/:id     -> Delete password  

---

##  Screenshots

### Home Page
![Home Page](./screenshots/home.png)

### Add Password
![Add Password](./screenshots/add.png)

### Password List
![Password List](./screenshots/add.png)

### Edit / Update Feature
![Edit Password](./screenshots/edited.png)

### Database
![Edit Password](./screenshots/mongodb.png)

---

##  Key Highlights

- Implemented full CRUD operations using REST APIs  
- Achieved seamless frontend-backend integration  
- Designed scalable and modular backend structure  
- Ensured efficient database operations with MongoDB  

---

##  Future Enhancements

- Add user authentication (JWT)  
- Encrypt stored passwords  
- Deploy on cloud (AWS / Render / Vercel)  
- Add search and filtering  

---

##  Author

Chetan M I  
GitHub: https://github.com/chetan-mi  
LinkedIn: https://linkedin.com/in/chetanmi  

---

##  If you like this project

Give it a star on GitHub!
