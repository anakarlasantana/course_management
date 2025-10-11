import { Request, Response, NextFunction } from "express";
import { PersonService } from "./service";
import { personSchema } from "./type";
import z from "zod";

export class PersonController {
    constructor(private readonly personService: PersonService) { }

    async list(req: Request, res: Response, next: NextFunction) {
        try {
            const people = await this.personService.listPeople();
            res.json(people);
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
            const person = await this.personService.getPersonById(id);
            res.json(person)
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
            const validatedData = personSchema.parse(req.body);
            const person = await this.personService.createPerson(validatedData);
            res.status(201).json(person);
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
            const validatedData = personSchema.parse(req.body);
            const updatedPerson = await this.personService.updatePerson(id, validatedData);
            res.json(updatedPerson)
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
            await this.personService.deletePerson(id);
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
