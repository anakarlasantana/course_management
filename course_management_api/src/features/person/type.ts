import * as z from "zod";

export const personSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(1, "O nome da pessoa é obrigatório"),
    email: z.email("Email da pessoa é obrigatório"),
    cpf: z.string().regex(/^\d{11}$/, "CPF inválido, deve conter 11 números")
});

export const CreatePersonSchema = personSchema.omit({ id: true });

z.globalRegistry.add(personSchema, { id: "Person" });
z.globalRegistry.add(CreatePersonSchema, { id: "CreatePerson" });

export const PersonJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.Person;
export const CreatePersonJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.CreatePerson;

export type Person = z.infer<typeof personSchema>;
export type CreatePerson = z.infer<typeof CreatePersonSchema>;
