import type { Control } from "react-hook-form";
import type { RegistrationFormData } from "../../../validation/RegistrationSchema";
import type { CourseData } from "../../../types/Course";
import type PersonData from "../../../types/Person";
import Input from "../../../components/TextField";
import SelectField from "../../../components/SelectField";

interface StatusOption {
    label: string;
    value: boolean;
}

interface RegistrationFormProps {
    control: Control<RegistrationFormData>;
    errors: any;
    optionCourse: CourseData[];
    optionPerson: PersonData[];
    isEdit: boolean;
}

export default function RegistrationForm({
    control,
    errors,
    optionCourse,
    optionPerson,
    isEdit
}: RegistrationFormProps) {

    const STATUS: StatusOption[] = [
        { label: "Ativo", value: true },
        { label: "Inativo", value: false },
    ];


    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <SelectField<CourseData>
                        label="Curso"
                        name="course_id"
                        control={control}
                        options={optionCourse}
                        error={errors.course_id?.message}
                        placeholder="Selecione o Curso"
                        getOptionLabel={(c) => c.name}
                        getOptionValue={(c) => c.id || ""}
                    />
                </div>

                <div className="flex-1 sm:w-1/2">
                    <SelectField<PersonData>
                        label="Pessoa"
                        name="person_id"
                        control={control}
                        options={optionPerson}
                        error={errors.person_id?.message}
                        placeholder="Selecione a Pessoa"
                        getOptionLabel={(p) => p.name}
                        getOptionValue={(p) => p.id || ""}
                    />
                </div>
            </div>

            {isEdit && (
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <div className="flex-1">
                        <Input
                            label="Nota"
                            name="note"
                            type="number"
                            placeholder="Adicione a nota..."
                            control={control}
                            error={errors.note?.message}
                        />
                    </div>
                    <div className="flex-1 sm:w-1/2">
                        <SelectField<StatusOption>
                            label="Status"
                            name="active"
                            control={control}
                            options={STATUS}
                            error={errors.active?.message}
                            placeholder="Selecione o status"
                            getOptionLabel={(p) => p.label}
                            getOptionValue={(p) => p.value}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}