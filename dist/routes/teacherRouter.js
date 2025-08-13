import express from 'express';
export const teacherRouter = express.Router();
import { createTeacher, getTeacherById, getAllTeachers } from '../controller/teacherController.js';
teacherRouter.post("/create-teacher", createTeacher);
teacherRouter.get("/teacherbyid/:id", getTeacherById);
teacherRouter.get("/getallteacher", getAllTeachers);
//# sourceMappingURL=teacherRouter.js.map