import { useState } from 'react';
import Grid from "../../components/Grid";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import { Button } from "../../components/Button";
import { Plus } from 'lucide-react';
import { courseService } from '../../services/courseService';
import { showError, showSuccess } from '../../utils/Notifications';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { courseSchema, type CourseFormData } from '../../validation/CourseSchema';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import ModalBase from '../../components/ModalBase';
import CourseForm from './Form/CourseForm';
import type { CourseData } from '../../types/Course';
import { formatDate } from '../../utils/FormatDate';

const COURSE_COLUMNS = [
    { key: 'name', label: 'Nome' },
    { key: 'start_date', label: 'Data Inicial', render: (row: any) => formatDate(row.start_date) },
    { key: 'end_date', label: 'Data Final', render: (row: any) => formatDate(row.end_date) },
    { key: 'actions', label: 'Ações', isAction: true },
];

const INITIAL_FORM_DATA: CourseFormData = {
    name: '',
    description: null,
    time: null as unknown as number,
    start_date: null,
    end_date: null,
};

export default function Course() {
    const { control, handleSubmit, reset, formState: { errors }, watch } = useForm<CourseFormData>({
        resolver: yupResolver(courseSchema),
        defaultValues: INITIAL_FORM_DATA,
        mode: 'onBlur',
    });

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [modalTitle, setModalTitle] = useState('Cadastrar Novo Curso');
    const [courseToDelete, setCourseToDelete] = useState<any | null>(null);
    const [courseToEditId, setCourseToEditId] = useState<number | null>(null);
    const queryClient = useQueryClient();
    const [searchText, setSearchText] = useState('');


    const { data: coursesData = [], isLoading } = useQuery({
        queryKey: ['REFRESH_COURSES'],
        queryFn: courseService.list,
    });

    const filteredCourse = coursesData.filter((course: CourseData) =>
        course.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const createCourse = useMutation({
        mutationFn: (data: CourseFormData) => courseService.create(data),
        onSuccess: () => {
            showSuccess("Curso criado com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_COURSES'] });
            handleCloseAllModals();
        },
        onError: (error: any) => {
            showError(error.response?.data?.message);
        },
    });

    const updateCourse = useMutation({
        mutationFn: ({ id, data }: { id: number; data: CourseFormData }) => courseService.update(id, data),
        onSuccess: () => {
            showSuccess("Curso atualizado com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_COURSES'] });
            handleCloseAllModals();
        },
        onError: (error: any) => {
            showError(error.response?.data?.message);
        },
    });

    const deleteCourse = useMutation({
        mutationFn: (id: number) => courseService.remove(id),
        onSuccess: () => {
            showSuccess("Curso excluído com sucesso!");
            queryClient.invalidateQueries({ queryKey: ['REFRESH_COURSES'] });
            handleCloseAllModals();
        },
        onError: () => showError("Erro ao excluir curso."),
    });

    const handleOpenFormModal = (title: string, data: CourseFormData, id: number | null) => {
        setModalTitle(title);
        reset({ ...INITIAL_FORM_DATA, ...data });
        setCourseToEditId(id);
        setIsFormModalOpen(true);
    };

    const handleOpenConfirmModal = (course: any) => {
        setCourseToDelete(course);
        setIsConfirmModalOpen(true);
    };

    const handleCloseAllModals = () => {
        setIsFormModalOpen(false);
        setIsConfirmModalOpen(false);
        setCourseToDelete(null);
        setCourseToEditId(null);
        reset(INITIAL_FORM_DATA);
    };

    const handleNew = () => handleOpenFormModal('Cadastrar Novo Curso', INITIAL_FORM_DATA, null);

    const handleEdit = (course: any) => handleOpenFormModal('Editar Curso: ' + course.name, course, course.id);

    const handleDelete = (course: any) => handleOpenConfirmModal(course);

    const handleSave = async (data: CourseFormData) => {
        setIsSubmitting(true);
        try {
            if (courseToEditId) {
                await updateCourse.mutateAsync({ id: courseToEditId, data });
            } else {
                await createCourse.mutateAsync(data);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!courseToDelete) return;
        setIsSubmitting(true);
        try {
            await deleteCourse.mutateAsync(courseToDelete.id);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800"> Gerenciamento de Cursos </h1>
                <Button variant="primary" icon={Plus} onClick={handleNew} className="w-full sm:w-auto"
                >
                    Adicionar Curso
                </Button>
            </div>
            <div className="mb-4 w-full sm:w-1/3">
                <input
                    type="text"
                    placeholder="Pesquisar curso..."
                    className="form-input"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
            </div>

            <Grid
                columns={COURSE_COLUMNS}
                data={filteredCourse}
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
                <CourseForm control={control} errors={errors} />
            </ModalBase>

            {courseToDelete && (
                <ConfirmationDialog
                    isOpen={isConfirmModalOpen}
                    onClose={handleCloseAllModals}
                    title="Confirmar Exclusão"
                    onConfirm={handleConfirmDelete}
                    isSubmitting={isSubmitting}
                    confirmText="Excluir"
                    confirmVariant="danger"
                    message={
                        <p>Tem certeza que deseja excluir esse curso <span className="font-semibold text-red-600">{courseToDelete.name}</span>?
                            Ao excluir o curso as inscrições relacionadas também serão removidas.
                        </p>
                    }
                />
            )}
        </div>
    );
}
