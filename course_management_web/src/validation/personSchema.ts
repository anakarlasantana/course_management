import * as yup from "yup";

export const personSchema = yup.object({
  name: yup.string().required("O nome é obrigatório"),
  cpf: yup
    .string()
    .matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF inválido")
    .required("O CPF é obrigatório"),
  email: yup.string().email("E-mail inválido").required("O e-mail é obrigatório"),
});

export type PersonFormData = yup.InferType<typeof personSchema>;
