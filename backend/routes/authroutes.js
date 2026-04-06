// import express from "express";

// import { loginUser, registerUser } from "../controller/auth-controller.js";

// const router = express.Router();

// // Auth Routes
// router.post("/signup", registerUser); // Register User

// router.post("/login", loginUser); // Login User

// export default router;

import express from "express";
import { registerUser, loginUser } from "../controllers/authcontrollers.js";

const router = express.Router();

// Register Route
router.post("/signup", registerUser);

// Login Route
router.post("/login", loginUser);

export default router;