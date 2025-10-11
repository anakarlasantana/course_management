import { Request, Response, NextFunction } from 'express';
import { CourseService } from './service';
import { courseSchema } from './type';
import z from 'zod';


export class CourseController {
    constructor(private readonly courseService: CourseService) {}
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const validatedData = courseSchema.parse(req.body);
            const course = await this.courseService.createCourse(validatedData);
            res.status(201).json(course);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            next(error);
        }
    }

    async list(req: Request, res: Response, next: NextFunction) {
        try {
            const courses = await this.courseService.listCourses();
            res.json(courses);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            next(error);
        }
    }

    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const course = await this.courseService.getCourseById(id);
            res.json(course);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const courseData = req.body;
            const updated = await this.courseService.updateCourse(id, courseData);
            res.json(updated);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            await this.courseService.deleteCourse(id);
            res.status(204).send();
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            next(error);
        }
    }
}
