import Input from "../../../components/TextField";
import type { PersonFormData } from "../../../types/Person";
import type { Control } from "react-hook-form";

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
        mask="999.999.999-99"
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
