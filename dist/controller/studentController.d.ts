import type { Request, Response } from 'express';
export interface StudentBody {
    name: string;
}
export declare const createStudent: (req: Request<{}, {}, StudentBody, {}>, res: Response) => Promise<void>;
export declare const getAllStudents: (req: Request<{}, {}, {}, {}>, res: Response) => Promise<void>;
export declare const getStudentbyid: (req: Request<{
    id: string;
}>, res: Response) => Promise<void>;
//# sourceMappingURL=studentController.d.ts.map