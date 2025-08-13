import express from 'express';
export const mainRouter = express.Router();
import { teacherRouter } from './teacherRouter.js';
import { studentRouter } from './studentRouter.js';
import { assignmentRouter } from './assignmentRouter.js';
mainRouter.use("/teacher", teacherRouter);
mainRouter.use("/student", studentRouter);
mainRouter.use("/assignment", assignmentRouter);
//# sourceMappingURL=mainRouter.js.map