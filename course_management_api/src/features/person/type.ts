import { z } from "zod";

export const personSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(1, "O nome da pessoa é obrigatório"),
    email: z.email("Email da pessoa é obrigatório"),
    cpf: z
        .string()
        .regex(/^\d{11}$/, "CPF inválido, deve conter 11 números")
});

export type Person = z.infer<typeof personSchema>;
