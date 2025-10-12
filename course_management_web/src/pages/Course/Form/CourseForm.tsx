import Input from "../../../components/TextField";
import type { Control } from "react-hook-form";
import type { CourseFormData } from "../../../validation/CourseSchema";
import TextArea from "../../../components/TextArea";
import DateInput from "../../../components/DateInput";

interface CourseFormProps {
    control: Control<CourseFormData>;
    errors: any;
}

export default function CourseForm({ control, errors }: CourseFormProps) {

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <Input
                        label="Nome do Curso"
                        name="name"
                        placeholder="Ex: Curso de React"
                        control={control}
                        error={errors.name?.message}
                    />
                </div>
                <div className="w-full sm:w-32">
                    <Input
                        label="Carga Horária"
                        name="time"
                        type="number"
                        placeholder="Horas"
                        control={control}
                        error={errors.time?.message}
                    />
                </div>
            </div>
            <TextArea
                label="Descrição"
                name="description"
                placeholder="Digite a descrição do curso..."
                control={control}
                error={errors.description?.message}
                rows={4}
            />
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <DateInput
                        label="Data Inicial"
                        name="start_date"
                        type="date"
                        control={control}
                        error={errors.start_date?.message}
                    />
                </div>
                <div className="flex-1">
                    <DateInput
                        label="Data Final"
                        name="end_date"
                        type="date"
                        control={control}
                        error={errors.end_date?.message}
                    />
                </div>
            </div>
        </div>
    );
}