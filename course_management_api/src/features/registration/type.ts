import { z } from "zod";

export const registrationSchema = z.object({
    id: z.number().optional(),
    personId: z.number().refine(val => val > 0, { message: "ID da pessoa é obrigatório" }),
    courseId: z.number().refine(val => val > 0, { message: "ID do curso é obrigatório" }),
    status: z.enum(["ATIVO", "INATIVO"]).default("ATIVO"),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
});


export const registrationFilterSchema = z.object({
    personId: z.string().optional(),
    courseId: z.string().optional(),
    status: z.enum(["ATIVO", "INATIVO"]).optional(),
});


export type Registration = z.infer<typeof registrationSchema>;

