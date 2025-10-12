import React, { useState } from 'react';
import Grid from "../../components/Grid";
import { useAppSelector } from '../../app/hooks';
import type { RootState } from '../../app/store';
import ModalBase from "../../components/ModalBase";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import { Button } from "../../components/Button";
import { Plus } from 'lucide-react';
import type PersonData from '../../types/Person';
import PersonForm from './Form/PersonForm';


export interface PersonFormData {
    name: string;
    cpf: string;
    email: string;
}

const PERSON_COLUMNS = [
    { key: 'name', label: 'Nome' },
    { key: 'cpf', label: 'CPF' },
    { key: 'email', label: 'E-mail' },
    { key: 'actions', label: 'Ações', isAction: true },
];

const selectPeople = (state: RootState) => state.people.list as unknown as PersonData[];

const INITIAL_FORM_DATA: PersonFormData = {
    name: '',
    cpf: '',
    email: ''
};

export default function Person() {
    const peopleData = useAppSelector(selectPeople);

    const mockPeople: PersonData[] = peopleData.length > 0 ? peopleData : [
        { id: '1', name: "José da Silva", cpf: "552.505.520-13", email: "jose@email.com" },
        { id: '2', name: "Ana Pereira", cpf: "123.456.789-00", email: "ana@email.com" },
    ];

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [modalTitle, setModalTitle] = useState('Cadastrar Nova Pessoa');

    const [formData, setFormData] = useState<PersonFormData>(INITIAL_FORM_DATA);
    const [personToDelete, setPersonToDelete] = useState<PersonData | null>(null);
    const [personToEditId, setPersonToEditId] = useState<string | null>(null);

    const handleOpenFormModal = (title: string, data: PersonFormData, id: string | null) => {
        setModalTitle(title);
        setFormData({ ...INITIAL_FORM_DATA, ...data });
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
        setFormData(INITIAL_FORM_DATA);
    };

    const handleNew = () => {
        handleOpenFormModal('Cadastrar Nova Pessoa', INITIAL_FORM_DATA, null);
    };

    function handleEdit(person: PersonData) {
        console.log('safe', person);
        const safeId = person.id ?? null;
        handleOpenFormModal('Editar Pessoa: ' + person?.name, person, safeId);

    };

    function handleDelete(person: PersonData) {
        handleOpenConfirmModal(person);
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        } as PersonFormData));
    };

    const handleSave = () => {
        setIsSubmitting(true);
        console.log(`Salvando dados (ID: ${personToEditId === null ? 'Novo' : personToEditId}):`, formData);

        setTimeout(() => {
            console.log(`Pessoa ${personToEditId === null ? 'criada' : 'editada'} com sucesso.`);
            setIsSubmitting(false);
            handleCloseAllModals();
        }, 1500);
    };

    const handleConfirmDelete = () => {
        if (!personToDelete) return;

        setIsSubmitting(true);
        console.log('Confirmando exclusão da pessoa ID:', personToDelete.id);

        setTimeout(() => {
            console.log(`Pessoa ${personToDelete.name} excluída com sucesso.`);
            setIsSubmitting(false);
            handleCloseAllModals();
        }, 1500);
    };


    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-extrabold text-gray-800">
                    Gerenciamento de Pessoas
                </h1>
                <Button variant="primary" icon={Plus} onClick={handleNew}>
                    Adicionar Pessoa
                </Button>
            </div>

            <Grid
                columns={PERSON_COLUMNS}
                data={mockPeople}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
            <ModalBase
                isOpen={isFormModalOpen}
                onClose={handleCloseAllModals}
                title={modalTitle}
                onConfirm={handleSave}
                isSubmitting={isSubmitting}
            >
                <PersonForm
                    formData={formData}
                    onChange={handleFormChange}
                />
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
