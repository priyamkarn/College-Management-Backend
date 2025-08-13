import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export const createStudent = async (req, res) => {
    try {
        const { name } = req.body;
        const student = await prisma.student.create({
            data: { name }
        });
        res.status(201).json(student);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create student' });
    }
};
export const getAllStudents = async (req, res) => {
    try {
        const students = await prisma.student.findMany();
        res.json(students);
    }
    catch (erorr) {
        res.status(500).json({ error: 'Failed to fetch students' });
    }
};
export const getStudentbyid = async (req, res) => {
    try {
        const { id } = req.params;
        const stud = await prisma.student.findUnique({
            where: { id: Number(id) }
        });
        if (!stud) {
            res.status(404).json({ error: 'Student not found' });
            return;
        }
        res.json(stud);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch student' });
    }
};
//# sourceMappingURL=studentController.js.map