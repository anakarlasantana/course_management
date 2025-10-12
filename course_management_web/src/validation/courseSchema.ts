import * as yup from "yup";

export const courseSchema = yup.object({
    name: yup.string().required("O nome do curso é obrigatório"),
    description: yup.string().nullable().default(null), 
    time: yup
        .number()
        .typeError("O tempo do curso deve ser um número")
        .integer("O tempo do curso deve ser um número inteiro")
        .positive("O tempo do curso deve ser positivo")
        .required("O tempo do curso é obrigatório"),
    start_date: yup.date().nullable().default(null),     
    end_date: yup.date().nullable().default(null),       
});

export type CourseFormData = yup.InferType<typeof courseSchema>;
