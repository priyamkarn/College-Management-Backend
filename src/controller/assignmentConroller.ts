import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export interface AssignmentBody {
  teacherId: number;
  studentId: number;
  marks: number;
}
export const createAssignment = async (
  req: Request<{}, {}, AssignmentBody>,
  res: Response
): Promise<void> => {
  try {
    const { teacherId, studentId, marks } = req.body;
    const assignment = await prisma.assignment.create({
      data: { teacherId, studentId, marks },
    });
    res.status(201).json(assignment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create assignment' });
  }
};
export const getAllAssignments = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const assignments = await prisma.assignment.findMany({
      include: {
        teacher: true,
        student: true,
      },
    });
    res.json(assignments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
};
export const getAssignmentById = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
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
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch assignment' });
  }
};
