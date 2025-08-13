import type { Request, Response } from 'express';
export interface TeacherBody {
    name: string;
    email: string;
}
export declare const createTeacher: (req: Request<{}, {}, TeacherBody>, res: Response) => Promise<void>;
export declare const getTeacherById: (req: Request<{
    id: string;
}>, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAllTeachers: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=teacherController.d.ts.map