import { RegistrationRepository } from "./respository";
import { registrationSchema, Registration } from "././type";


export class RegistrationService {
    constructor(private readonly registrationRepository: RegistrationRepository) { }

    async createRegistration(data: Registration) {
        const validatedData = registrationSchema.pick({ personId: true, courseId: true }).parse(data);

        const existing = await this.registrationRepository.findAll({
            personId: validatedData.personId,
            courseId: validatedData.courseId,
        });
        if (existing.length > 0) {
            throw new Error("Essa pessoa já está inscrita neste curso.");
        }

        const fullData = registrationSchema.parse({ ...validatedData, status: "ATIVO" });
        return this.registrationRepository.create(fullData);
    }

    async updateRegistrationStatus(id: number, status: string) {
        const validatedStatus = registrationSchema.pick({ status: true }).parse({ status });
        await this.getRegistrationById(id);
        return this.registrationRepository.update(id, validatedStatus);
    }

    async deleteRegistration(id: number) {
        await this.getRegistrationById(id);
        return this.registrationRepository.delete(id);
    }

    async listRegistrations(filter?: Partial<Registration>) {
        return this.registrationRepository.findAll(filter);
    }

    private async getRegistrationById(id: number) {
        const registration = await this.registrationRepository.findById(id);
        if (!registration) throw new Error("Inscrição não encontrada.");
        return registration;
    }
}
