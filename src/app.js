import express from "express"

const app = express(); // creating an express app

app.use(express.json()); // middleware to parse json bodies and make it available in req.body

app.use(express.urlencoded({ extended: true })); // parse urlencoded form bodies (Postman form-data/x-www-form-urlencoded)

 
// User and Post routes import
import userRouter from './routes/user.route.js';
import postRouter from './routes/post.route.js';

// User and Post routes declaration
app.use('/api/v1/users', userRouter);
app.use('/api/v1/posts', postRouter);

export default app;

// Register route: http://localhost:4000/api/v1/users/register
// Login route: http://localhost:4000/api/v1/users/login
// Logout route: http://localhost:4000/api/v1/users/logout

// Create Post route: http://localhost:4000/api/v1/posts/create
// Get Post route: http://localhost:4000/api/v1/posts/get
// Update Post route: http://localhost:4000/api/v1/posts/update/:id
// Delete Post route: http://localhost:4000/api/v1/posts/delete/:id

