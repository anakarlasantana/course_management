import Input from "../../../components/TextField";
import type { Control } from "react-hook-form";
import type { PersonFormData } from "../../../validation/PersonSchema";

interface PersonFormProps {
  control: Control<PersonFormData>;
  errors: any;
}

export default function PersonForm({ control, errors }: PersonFormProps) {



  return (
    <div className="space-y-4">
      <Input
        label="Nome Completo"
        name="name"
        placeholder="Ex: João da Silva"
        control={control}
        error={errors.name?.message}
      />

      <Input
        label="CPF"
        name="cpf"
        placeholder="000.000.000-00"
        mask="000.000.000-00"
        control={control}
        error={errors.cpf?.message}
      />
      <Input
        label="E-mail"
        name="email"
        type="email"
        placeholder="exemplo@dominio.com"
        control={control}
        error={errors.email?.message}
      />
    </div>
  );
}
