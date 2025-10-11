import { PrismaClient } from '@prisma/client';
import { Course } from './type';

export class CourseRepository {
    private prisma: PrismaClient;

    constructor(prismaClient: PrismaClient) {
        this.prisma = prismaClient;
    }

    async findAll() {
        return this.prisma.course.findMany();
    }

    async findById(id: number) {
        return this.prisma.course.findUnique({
            where: { id },
        });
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