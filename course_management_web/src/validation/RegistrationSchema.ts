import * as yup from "yup";

export const registrationSchema = yup.object({
  person_id: yup
    .number()
    .nullable()
    .typeError("Pessoa é obrigatória")
    .integer("Pessoa inválida")
    .required("Pessoa é obrigatória"),

  course_id: yup
    .number()
    .nullable()
    .typeError("Curso é obrigatório")
    .integer("Curso inválido")
    .required("Curso é obrigatório"),

  active: yup
    .boolean()
    .default(true),

  note: yup
    .number()
    .typeError("Nota inválida")
    .min(0, "Nota mínima é 0")
    .max(999.99, "Nota máxima é 999.99")
    .nullable()
    .default(null),
});

export type RegistrationFormData = yup.InferType<typeof registrationSchema>;
