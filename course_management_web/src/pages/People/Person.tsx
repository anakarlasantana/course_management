import { useState } from 'react';
import Grid from "../../components/Grid";
import ModalBase from "../../components/ModalBase";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import { Button } from "../../components/Button";
import { Plus } from 'lucide-react';
import PersonForm from './Form/PersonForm';
import { personService } from '../../services/personService';
import { showError, showSuccess } from '../../utils/Notifications';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { personSchema, type PersonFormData } from '../../validation/PersonSchema';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type PersonData from '../../types/Person';

const PERSON_COLUMNS = [
    { key: 'name', label: 'Nome' },
    { key: 'cpf', label: 'CPF' },
    { key: 'email', label: 'E-mail' },
    { key: 'actions', label: 'Ações', isAction: true },
];

const INITIAL_FORM_DATA: PersonFormData = {
    name: '',
    cpf: '',
    email: ''
};

export default function Person() {
    const { control, handleSubmit, reset, formState: { errors }, watch } = useForm<PersonFormData>({
        resolver: yupResolver(personSchema),
        defaultValues: INITIAL_FORM_DATA,
        mode: 'onBlur',
    });

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [modalTitle, setModalTitle] = useState('Cadastrar Nova Pessoa');
    const [personToDelete, setPersonToDelete] = useState<PersonData | null>(null);
    const [personToEditId, setPersonToEditId] = useState<number | null>(null);
    const queryClient = useQueryClient();
    const [searchText, setSearchText] = useState('');

    const { data: peopleData = [], isLoading } = useQuery({
        queryKey: ['REFRESH_PEOPLE'],
        queryFn: personService.list,
    });

    const filteredPeople = peopleData.filter((person: PersonData) =>
        person.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const createPerson = useMutation({
        mutationFn: (data: PersonFormData) => personService.create(data),
        onSuccess: () => {
            showSuccess("Pessoa criada com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_PEOPLE'] });
            handleCloseAllModals();
        },
        onError: (error: any) => {
            showError(error.response?.data?.message);
        },
    });

    const updatePerson = useMutation({
        mutationFn: ({ id, data }: { id: number; data: PersonFormData }) => personService.update(id, data),
        onSuccess: () => {
            showSuccess("Pessoa atualizada com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_PEOPLE'] });
            handleCloseAllModals();
        },
        onError: (error: any) => {
            showError(error.response?.data?.message);
        },
    });

    const deletePerson = useMutation({
        mutationFn: (id: number) => personService.remove(id),
        onSuccess: () => {
            showSuccess("Pessoa excluída com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_PEOPLE'] });
            handleCloseAllModals();
        },
        onError: () => showError("Erro ao excluir pessoa."),
    });


    const handleOpenFormModal = (title: string, data: PersonFormData, id: number | null) => {
        setModalTitle(title);
        reset({ ...INITIAL_FORM_DATA, ...data });
        setPersonToEditId(id);
        setIsFormModalOpen(true);
    };

    const handleOpenConfirmModal = (person: PersonData) => {
        setPersonToDelete(person);
        setIsConfirmModalOpen(true);
    };

    const handleCloseAllModals = () => {
        setIsFormModalOpen(false);
        setIsConfirmModalOpen(false);
        setPersonToDelete(null);
        setPersonToEditId(null);
        reset(INITIAL_FORM_DATA);
    };

    const handleNew = () => handleOpenFormModal('Cadastrar Nova Pessoa', INITIAL_FORM_DATA, null);

    const handleEdit = (person: PersonData) => {
        handleOpenFormModal('Editar Pessoa: ' + person.name, person, person.id ?? null);
    };

    const handleDelete = (person: PersonData) => handleOpenConfirmModal(person);

    const handleSave = async (data: PersonFormData) => {
        setIsSubmitting(true);
        try {
            if (personToEditId) {
                await updatePerson.mutateAsync({ id: personToEditId, data });
            } else {
                await createPerson.mutateAsync(data);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!personToDelete) return;
        setIsSubmitting(true);
        try {
            await deletePerson.mutateAsync(Number(personToDelete.id));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
                    Gerenciamento de Pessoas
                </h1>
                <Button variant="primary" icon={Plus} onClick={handleNew} className="w-full sm:w-auto"
                >
                    Adicionar Pessoa
                </Button>
            </div>
            <div className="mb-4 w-full sm:w-1/3">
                <input
                    type="text"
                    placeholder="Pesquisar pessoa..."
                    className="form-input"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
            </div>
            <Grid
                columns={PERSON_COLUMNS}
                data={filteredPeople}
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
                <PersonForm control={control} errors={errors} />
            </ModalBase>

            {personToDelete && (
                <ConfirmationDialog
                    isOpen={isConfirmModalOpen}
                    onClose={handleCloseAllModals}
                    title="Confirmar Exclusão"
                    onConfirm={handleConfirmDelete}
                    isSubmitting={isSubmitting}
                    confirmText="Excluir"
                    confirmVariant="danger"
                    message={
                        <p>Você tem certeza que deseja **excluir permanentemente** a pessoa: <span className="font-semibold text-red-600">{personToDelete.name}</span>?</p>
                    }
                />
            )}
        </div>
    );
}
