import { RegistrationRepository } from "./respository";
import { registrationSchema, Registration } from "././type";


export class RegistrationService {
    constructor(private readonly registrationRepository: RegistrationRepository) { }

    async createRegistration(data: Registration) {
        const validatedData = registrationSchema.pick({ person_id: true, course_id: true }).parse(data);

        const existing = await this.registrationRepository.findAll({
            person_id: validatedData.person_id,
            course_id: validatedData.course_id,
        });
        if (existing.length > 0) {
            throw new Error("Essa pessoa já está inscrita neste curso.");
        }

        const fullData = registrationSchema.parse({
            ...validatedData,
            active: data.active ?? true,
            note: data?.note ?? null,
        });
        return this.registrationRepository.create(fullData);
    }

    async updateRegistration(id: number, data: Partial<Registration>) {
        await this.getRegistrationById(id);
        const validatedData = registrationSchema.partial().parse(data);
        return this.registrationRepository.update(id, validatedData);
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
