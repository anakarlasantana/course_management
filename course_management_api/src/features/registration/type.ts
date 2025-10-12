import * as z from "zod";

export const registrationSchema = z.object({
    id: z.number().optional(),
    person_id: z.number().refine(val => val > 0, { message: "ID da pessoa é obrigatório" }),
    course_id: z.number().refine(val => val > 0, { message: "ID do curso é obrigatório" }),
    active: z.boolean().default(true),
    note: z.number().nullable().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
});

export const CreateRegistrationSchema = registrationSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const registrationFilterSchema = z.object({
    person_id: z.string().optional(),
    course_id: z.string().optional(),
    active: z.boolean().default(true),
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
