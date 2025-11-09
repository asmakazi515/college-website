import express from "express";
import Student from "../models/Student.js"; // your model

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, course } = req.body;
    const student = new Student({ name, email, phone, course });
    await student.save();
    res.status(201).json({ message: "Student registered successfully", student });
  } catch (err) {
    console.error(err); // <-- very important to see backend errors
    res.status(500).json({ message: "Already registered" });
  }
});

export default router;
