import React, { type ReactNode } from 'react';
import ModalBase from './ModalBase';
import { Button } from './Button';
import { AlertTriangle, Trash2 } from 'lucide-react';

interface ConfirmationDialogProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    message: ReactNode;
    onConfirm: () => void;
    confirmText?: string;
    isSubmitting?: boolean;
    confirmVariant?: "primary" | "secondary" | "tab" | "danger";
}

export default function ConfirmationDialog({
    isOpen,
    onClose,
    title,
    message,
    onConfirm,
    confirmText = 'Confirmar',
    isSubmitting = false,
    confirmVariant = 'danger',
}: ConfirmationDialogProps) {

    const buttonVariant: "primary" | "secondary" | "tab" | "danger" = confirmVariant;
    const ButtonIcon = confirmVariant === 'danger' ? Trash2 : AlertTriangle;

    return (
        <ModalBase
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            hideFooter={true}
        >
            <div className="flex items-start space-x-4">
                <div className="pt-1">
                    <AlertTriangle
                        className={confirmVariant === 'danger' ? "text-red-500" : "text-yellow-500"}
                        size={24}
                    />
                </div>

                <div className="flex-1 text-gray-700">
                    {message}

                    <div className="mt-6 flex justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </Button>

                        <Button
                            variant={buttonVariant}
                            onClick={onConfirm}
                            disabled={isSubmitting}
                            icon={ButtonIcon}
                        >
                            {isSubmitting ? 'Aguarde...' : confirmText}
                        </Button>
                    </div>
                </div>
            </div>
        </ModalBase>
    );
}
