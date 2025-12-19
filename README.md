**🎬 CineVault – MERN Stack Movie Application**
Role-Based Access Control (RBAC)

CineVault is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) movie application that allows users to explore and search movies, while administrators can securely manage movie content.
The application integrates the OMDb API along with admin-added movies stored in MongoDB.

**🌐 Live Project**

**Live Website:**
👉 https://movie-app-sooty-zeta-82.vercel.app

**Admin Login Page:**
👉 https://movie-app-sooty-zeta-82.vercel.app/admin/login

**🔐 Admin Credentials (For Demo / Evaluation)**
Email: admin@example.com
Password: password


⚠️ Note: Admin registration is disabled. Only predefined admin credentials can access the admin panel.

**📂 GitHub Repository**

👉 https://github.com/gauravbhuravane/movie-app.git

**🚀 Features**
**👤 User Features**

User registration and login

Browse movies fetched from OMDb API

View detailed movie information

Search movies by:

Movie name

Movie description (plot)

Sort movies by:

Name

Rating

Release year

Duration

Pagination for smooth browsing

Responsive and clean UI

**🔐 Admin Features**

Secure admin login

Role-based protected routes

Admin dashboard

Add new movies with poster upload

Edit movie details (including poster)

Delete movies

Admin-added movies appear on:

Home page

Search page

Movie details page

**🎥 Movie Details**

Supports both:

OMDb movies (using imdbID)

Admin movies (stored in MongoDB)

A single Movie Details page intelligently handles both sources

**🛠️ Technology Stack**
**Frontend**

React.js (Vite)

React Router DOM

Context API

Material UI

Tailwind CSS

Framer Motion

Axios

**Backend**

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

bcrypt (password hashing)

Multer (image upload)

**Deployment**

Frontend: Vercel

Backend: Vercel

**Database: MongoDB Atlas**

**🔑 Authentication & Security**

JWT-based authentication

Password hashing using bcrypt

Role-based access control (User / Admin)

Protected admin routes

Environment variables secured using .env

**⚠️ Important Note**

The application may take some time to load movies when accessed for the first time.
This happens because the backend server is hosted on a free-tier cloud service, which may go into a sleep state when inactive.
Once the server becomes active, the application loads and works normally.

**👨‍💻 Developer Information**

Name: Gaurav Bhuravane
Contact Number: 9021042998
Email: bhuravanegaurav@gmail.com

**📌 Conclusion**

CineVault demonstrates a complete MERN stack web application with real-world features such as authentication, authorization, API integration, file uploads, and cloud deployment.
The project follows best practices and is suitable for academic submission, assignments, and professional portfolio use.
