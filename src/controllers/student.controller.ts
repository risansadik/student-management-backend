import { studentModel } from "../model/student.schema.ts"
import express from 'express'

class StudentController {

    getAllStudents = async (req: express.Request, res: express.Response) => {
        try {
            const students = await studentModel.find();
            return res.status(200).json({ data: students })
        } catch (error) {
            return res.sendStatus(404)
        }
    }

    getStudent = async (req: express.Request, res: express.Response) => {
        try {

            const { id } = req.params;
            const student = await studentModel.findById(id);
            return res.status(200).json({ data: student })
        } catch (error) {
            return res.sendStatus(404)
        }
    }

    createStudent = async (req: express.Request, res: express.Response) => {
        try {

            const { name, email, grade } = req.body;
            const newStudent = await studentModel.create({
                name,
                email,
                grade,
            })

            await newStudent.save();
            return res.status(201).json({ message: `Student created` })
        } catch (error) {
            return res.sendStatus(404);
        }
    }

    updateStudent = async (req: express.Request, res: express.Response) => {
        try {
            const { id } = req.params;
            const { name, email, grade } = req.body;
            const student = await studentModel.findById(id);
            if (student) {
                student.name = name,
                    student.email = email,
                    student.grade = grade

                await student.save();
                return res.status(200).json({ message: `Student updated`, data: student })
            }
            return res.sendStatus(400);
        } catch (error) {
            return res.sendStatus(400)
        }
    }

    deleteStudent = async (req: express.Request, res: express.Response) => {
        try {
            const { id } = req.params;
            await studentModel.findByIdAndDelete(id);
            return res.status(200).json({ message: `Student deleted` })
        } catch (error) {
            res.sendStatus(404)
        }
    }
}

export default new StudentController();