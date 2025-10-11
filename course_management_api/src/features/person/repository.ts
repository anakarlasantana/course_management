import { PrismaClient } from "@prisma/client";
import { Person } from "./type";

export class PersonRepository {
    private prisma: PrismaClient;

    constructor(prismaClient: PrismaClient) {
        this.prisma = prismaClient;
    }

    async findAll() {
        return this.prisma.person.findMany();
    }

    async findById(id: number) {
        return this.prisma.person.findUnique({
            where: { id },
        });
    }

    async create(data: Person) {
        return this.prisma.person.create({ data });
    }

    async update(id: number, data: Person) {
        return this.prisma.person.update({
            where: { id },
            data,
        });
    }

    async delete(id: number) {
        return this.prisma.person.delete({
            where: { id },
        });
    }
}
