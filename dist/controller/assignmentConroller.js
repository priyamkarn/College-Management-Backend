import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export const createAssignment = async (req, res) => {
    try {
        const { teacherId, studentId, marks } = req.body;
        const assignment = await prisma.assignment.create({
            data: { teacherId, studentId, marks },
        });
        res.status(201).json(assignment);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create assignment' });
    }
};
export const getAllAssignments = async (req, res) => {
    try {
        const assignments = await prisma.assignment.findMany({
            include: {
                teacher: true,
                student: true,
            },
        });
        res.json(assignments);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch assignments' });
    }
};
export const getAssignmentById = async (req, res) => {
    try {
        const { id } = req.params;
        const assignment = await prisma.assignment.findUnique({
            where: { id: Number(id) },
            include: {
                teacher: true,
                student: true,
            },
        });
        if (!assignment) {
            res.status(404).json({ error: 'Assignment not found' });
            return;
        }
        res.json(assignment);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch assignment' });
    }
};
//# sourceMappingURL=assignmentConroller.js.map