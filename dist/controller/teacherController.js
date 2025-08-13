import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export const createTeacher = async (req, res) => {
    try {
        const { name, email } = req.body;
        const teacher = await prisma.teacher.create({
            data: { name, email },
        });
        res.status(201).json(teacher);
    }
    catch (error) {
        console.error("Prisma error:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
};
export const getTeacherById = async (req, res) => {
    try {
        const { id } = req.params;
        const teacher = await prisma.teacher.findUnique({
            where: { id: Number(id) },
        });
        if (!teacher) {
            return res.status(404).json({ error: 'Teacher not found' });
        }
        res.json(teacher);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch teacher' });
    }
};
export const getAllTeachers = async (req, res) => {
    try {
        const teachers = await prisma.teacher.findMany();
        res.json(teachers);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch teachers' });
    }
};
//# sourceMappingURL=teacherController.js.map