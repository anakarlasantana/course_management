import { PrismaClient } from "@prisma/client";
import { Registration } from "./type";

export class RegistrationRepository {
    private prisma: PrismaClient;

    constructor(prismaClient: PrismaClient) {
        this.prisma = prismaClient;
    }

    async findAll(filter?: Partial<Registration>) {
        const where: any = {};

        if (filter?.personId) where.personId = filter.personId;
        if (filter?.courseId) where.courseId = filter.courseId;
        if (filter?.status) where.status = filter.status;

        return this.prisma.registration.findMany({ where });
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
