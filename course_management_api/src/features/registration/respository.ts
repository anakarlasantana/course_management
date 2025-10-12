import { PrismaClient } from "@prisma/client";
import { Registration } from "./type";

export class RegistrationRepository {
    private prisma: PrismaClient;

    constructor(prismaClient: PrismaClient) {
        this.prisma = prismaClient;
    }

    async findAll(filter?: Partial<Registration>) {
        const where: any = {};

        if (filter?.person_id) where.person_id = filter.person_id;
        if (filter?.course_id) where.course_id = filter.course_id;
        if (filter?.active !== undefined) where.active = filter.active;

        return this.prisma.registration.findMany({
            where,
            include: {
                person: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                course: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
    }

    async findById(id: number) {
        return this.prisma.registration.findUnique({ where: { id } });
    }

    async update(id: number, data: Partial<Registration>) {
        return this.prisma.registration.update({
            where: { id },
            data,
        });
    }

    async delete(id: number) {
        return this.prisma.registration.delete({ where: { id } });
    }

    async create(data: Registration) {
        return this.prisma.registration.create({ data });
    }
}
