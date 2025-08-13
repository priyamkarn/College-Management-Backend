import type { Request, Response } from 'express';
export interface AssignmentBody {
    teacherId: number;
    studentId: number;
    marks: number;
}
export declare const createAssignment: (req: Request<{}, {}, AssignmentBody>, res: Response) => Promise<void>;
export declare const getAllAssignments: (req: Request, res: Response) => Promise<void>;
export declare const getAssignmentById: (req: Request<{
    id: string;
}>, res: Response) => Promise<void>;
//# sourceMappingURL=assignmentConroller.d.ts.map