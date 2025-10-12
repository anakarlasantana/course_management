import { Request, Response, NextFunction } from "express";
import { RegistrationService } from "./service";
import { z } from "zod";
import { registrationFilterSchema } from "./type";

export class RegistrationController {
    constructor(private readonly registrationService: RegistrationService) { }

    async list(req: Request, res: Response, next: NextFunction) {
        try {
            const parsed = registrationFilterSchema.parse(req.query);
            const filter = {
                personId: req.query.personId ? Number(req.query.personId) : undefined,
                courseId: req.query.courseId ? Number(req.query.courseId) : undefined,
                active: parsed.active
            };
            const registrations = await this.registrationService.listRegistrations(filter);
            res.status(200).json(registrations);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            next(error);
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const registration = await this.registrationService.createRegistration(req.body);
            res.status(201).json(registration);
        } catch (error: any) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            if (error.message.includes("já está inscrita")) {
                return res.status(409).json({ message: error.message });
            }
            next(error);
        }
    }

    async updateStatus(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const { active } = req.body;
            const updated = await this.registrationService.updateRegistrationStatus(id, active);
            res.status(200).json(updated);
        } catch (error: any) {
            if (error instanceof z.ZodError) {
                const formatted = z.treeifyError(error);
                return res.status(400).json({ errors: formatted });
            }
            if (error.message === "Inscrição não encontrada.") {
                return res.status(404).json({ message: error.message });
            }
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            await this.registrationService.deleteRegistration(id);
            res.status(204).send();
        } catch (error: any) {
            if (error.message === "Inscrição não encontrada.") {
                return res.status(404).json({ message: error.message });
            }
            next(error);
        }
    }
}
