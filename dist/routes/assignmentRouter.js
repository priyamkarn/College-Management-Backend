import express from 'express';
export const assignmentRouter = express.Router();
import { createAssignment, getAllAssignments, getAssignmentById } from '../controller/assignmentConroller.js';
assignmentRouter.post("/create-assignment", createAssignment);
assignmentRouter.get("/assignmentbyid/:id", getAssignmentById);
assignmentRouter.get("/getallassignment", getAllAssignments);
//# sourceMappingURL=assignmentRouter.js.map