import { useState } from 'react';
import Grid from "../../components/Grid";
import ModalBase from "../../components/ModalBase";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import { Button } from "../../components/Button";
import { Plus, Watch } from 'lucide-react';
import { showError, showSuccess } from '../../utils/Notifications';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registrationSchema, type RegistrationFormData } from '../../validation/RegistrationSchema';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type RegistrationData from '../../types/Registration';
import { registrationService } from '../../services/RegistrationService';
import RegistrationForm from './Form/RegistrationForm';
import { courseService } from '../../services/courseService';
import { personService } from '../../services/personService';

const REGISTRATION_COLUMNS: {
    key: keyof RegistrationData | 'person_name' | 'course_name' | 'actions';
    label: string;
    isAction?: boolean;
    render?: (row: RegistrationData) => React.ReactNode;
}[] = [
        { key: 'person_name', label: 'Pessoa', render: row => row.person.name },
        { key: 'course_name', label: 'Curso', render: row => row.course.name },
        { key: 'note', label: 'Nota' },
        {
            key: 'active', label: 'Status', render: row => (
                <span className={row.active ? "text-green-500 font-semibold" : "text-red-500 font-semibold"}>
                    {row.active ? 'Ativo' : 'Inativo'}
                </span>
            )
        },
        { key: 'actions', label: 'Ações', isAction: true },
    ];


const INITIAL_FORM_DATA: RegistrationFormData = {
    person_id: null as unknown as number,
    course_id: null as unknown as number,
    active: true,
    note: null,
};


export default function Registration() {
    const { control, handleSubmit, reset, formState: { errors }, watch } = useForm<RegistrationFormData>({
        resolver: yupResolver(registrationSchema),
        defaultValues: INITIAL_FORM_DATA,
        mode: 'onBlur',
    });

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [modalTitle, setModalTitle] = useState('Cadastrar Nova Inscrição');
    const [registrationToDelete, setRegistrationToDelete] = useState<RegistrationData | null>(null);
    const [registrationToEditId, setRegistrationToEditId] = useState<number | null>(null);
    const queryClient = useQueryClient();
    const [searchText, setSearchText] = useState('');

    const { data: coursesData = [] } = useQuery({
        queryKey: ['REFRESH_COURSES'],
        queryFn: courseService.list,
    });

    const { data: peopleData = [] } = useQuery({
        queryKey: ['REFRESH_PEOPLE'],
        queryFn: personService.list,
    });

    const { data: registrationsData = [], isLoading } = useQuery({
        queryKey: ['REFRESH_REGISTRATIONS'],
        queryFn: registrationService.list,
    });

    const filteredRegistrations = registrationsData.filter((register: RegistrationData) =>
        register.person.name.toLowerCase().includes(searchText.toLowerCase())
    );


    const createRegistration = useMutation({
        mutationFn: (data: RegistrationFormData) => registrationService.create(data),
        onSuccess: () => {
            showSuccess("Inscrição criada com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_REGISTRATIONS'] });
            handleCloseAllModals();
        },
        onError: (error: any) => {
            showError(error.response?.data?.message);
        },
    });

    const updateRegistration = useMutation({
        mutationFn: ({ id, data }: { id: number; data: RegistrationFormData }) => registrationService.update(id, data),
        onSuccess: () => {
            showSuccess("Inscrição atualizada com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_REGISTRATIONS'] });
            handleCloseAllModals();
        },
        onError: (error: any) => {
            showError(error.response?.data?.message);
        },
    });

    const deleteRegistration = useMutation({
        mutationFn: (id: number) => registrationService.remove(id),
        onSuccess: () => {
            showSuccess("Inscrição excluída com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_REGISTRATIONS'] });
            handleCloseAllModals();
        },
        onError: () => showError("Erro ao excluir inscrição."),
    });

    const handleOpenFormModal = (title: string, data: RegistrationFormData, id: number | null) => {
        setModalTitle(title);
        reset({ ...INITIAL_FORM_DATA, ...data });
        setRegistrationToEditId(id);
        setIsFormModalOpen(true);
    };

    const handleOpenConfirmModal = (registration: RegistrationData) => {
        setRegistrationToDelete(registration);
        setIsConfirmModalOpen(true);
    };

    const handleCloseAllModals = () => {
        setIsFormModalOpen(false);
        setIsConfirmModalOpen(false);
        setRegistrationToDelete(null);
        setRegistrationToEditId(null);
        reset(INITIAL_FORM_DATA);
    };

    const handleNew = () => handleOpenFormModal('Cadastrar Nova Inscrição', INITIAL_FORM_DATA, null);

    const handleEdit = (registration: RegistrationData) =>
        handleOpenFormModal(
            'Editar Inscrição: ' + registration.person.name,
            {
                person_id: registration.person.id!,
                course_id: registration.course.id!,
                active: registration.active,
                note: registration.note ?? null,
            },
            registration.id ?? null
        );


    const handleDelete = (registration: RegistrationData) => handleOpenConfirmModal(registration);

    const handleSave = async (data: RegistrationFormData) => {
        setIsSubmitting(true);
        try {
            if (registrationToEditId) {
                await updateRegistration.mutateAsync({ id: registrationToEditId, data });
            } else {
                await createRegistration.mutateAsync(data);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!registrationToDelete) return;
        setIsSubmitting(true);
        try {
            await deleteRegistration.mutateAsync(registrationToDelete.id!);
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className="p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
                    Gerenciamento de Inscrições
                </h1>
                <Button
                    variant="primary"
                    icon={Plus}
                    onClick={handleNew}
                    className="w-full sm:w-auto"
                >
                    Adicionar Inscrição
                </Button>
            </div>
            <div className="mb-4 w-full sm:w-1/3">
                <input
                    type="text"
                    placeholder="Pesquisar inscrição..."
                    className="form-input"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
            </div>
            <Grid
                columns={REGISTRATION_COLUMNS}
                data={filteredRegistrations}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            <ModalBase
                isOpen={isFormModalOpen}
                onClose={handleCloseAllModals}
                title={modalTitle}
                onConfirm={handleSubmit(handleSave)}
                isSubmitting={isSubmitting}
            >
                <RegistrationForm
                    control={control}
                    errors={errors}
                    optionCourse={coursesData}
                    optionPerson={peopleData}
                    isEdit={!!registrationToEditId}
                />
            </ModalBase>

            {registrationToDelete && (
                <ConfirmationDialog
                    isOpen={isConfirmModalOpen}
                    onClose={handleCloseAllModals}
                    title="Confirmar Exclusão"
                    onConfirm={handleConfirmDelete}
                    isSubmitting={isSubmitting}
                    confirmText="Excluir"
                    confirmVariant="danger"
                    message={
                        <p>Você tem certeza que deseja **excluir permanentemente** a inscrição de <span className="font-semibold text-red-600">{registrationToDelete.person?.name}</span>?</p>
                    }
                />
            )}
        </div>
    );
}
