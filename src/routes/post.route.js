import { Router } from 'express'; // importing Router from express

// importing controller functions
import { createPost, getPosts, updatePost, deletePost } from "../controllers/post.controller.js"; 

const router = Router() // creating a router instance

// Defining routes and linking them to controller functions
router.route('/create').post(createPost);
router.route('/get').get(getPosts);
router.route('/update/:id').patch(updatePost);
router.route('/delete/:id').delete(deletePost);

export default router;