import { PrismaClient } from '@prisma/client';
import { Course } from './type';

export class CourseRepository {
    private prisma: PrismaClient;

    constructor(prismaClient: PrismaClient) {
        this.prisma = prismaClient;
    }

    async findAll() {
        const courses = await this.prisma.course.findMany();

        return courses.map((course: { start_date: string | number | Date; end_date: string | number | Date; }) => ({
            ...course,
            start_date: new Date(course.start_date).toISOString().split("T")[0],
            end_date: new Date(course.end_date).toISOString().split("T")[0],
        }));
    }


    async findById(id: number) {
        const course = await this.prisma.course.findUnique({
            where: { id },
        });
        if (!course) return null;
        return {
            ...course,
            start_date: new Date(course.start_date).toISOString().split("T")[0],
            end_date: new Date(course.end_date).toISOString().split("T")[0],
        };
    }

    async create(data: { name: string; description?: string }) {
        return this.prisma.course.create({ data });
    }

    async update(id: number, courseData: Course) {
        return this.prisma.course.update({
            where: { id },
            data: courseData,
        });
    }

    async delete(id: number) {
        return this.prisma.course.delete({ where: { id } });
    }
}