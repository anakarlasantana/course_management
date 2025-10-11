import * as z from "zod";

export const registrationSchema = z.object({
    id: z.number().optional(),
    personId: z.number().refine(val => val > 0, { message: "ID da pessoa é obrigatório" }),
    courseId: z.number().refine(val => val > 0, { message: "ID do curso é obrigatório" }),
    status: z.enum(["ATIVO", "INATIVO"]).default("ATIVO"),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
});

export const CreateRegistrationSchema = registrationSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const registrationFilterSchema = z.object({
    personId: z.string().optional(),
    courseId: z.string().optional(),
    status: z.enum(["ATIVO", "INATIVO"]).optional(),
});

z.globalRegistry.add(registrationSchema, { id: "Registration" });
z.globalRegistry.add(CreateRegistrationSchema, { id: "CreateRegistration" });
z.globalRegistry.add(registrationFilterSchema, { id: "RegistrationFilter" });

export const RegistrationJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.Registration;
export const CreateRegistrationJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.CreateRegistration;
export const RegistrationFilterJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.RegistrationFilter;

export type Registration = z.infer<typeof registrationSchema>;
export type CreateRegistration = z.infer<typeof CreateRegistrationSchema>;
export type RegistrationFilter = z.infer<typeof registrationFilterSchema>;
