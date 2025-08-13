import express from 'express';
export const studentRouter = express.Router();
import { createStudent, getAllStudents, getStudentbyid } from '../controller/studentController.js';
studentRouter.post("/create-student", createStudent);
studentRouter.get("/getallstudent", getAllStudents);
studentRouter.get("/getstudentbyid/:id", getStudentbyid);
//# sourceMappingURL=studentRouter.js.map