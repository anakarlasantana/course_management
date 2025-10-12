import React, { type ReactNode } from 'react';
import { Button } from './Button';

interface ModalBaseProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    onConfirm?: () => void;
    confirmText?: string;
    isSubmitting?: boolean;
    hideFooter?: boolean;
}

export default function ModalBase({
    isOpen,
    onClose,
    title,
    children,
    onConfirm,
    confirmText = 'Salvar',
    isSubmitting = false,
    hideFooter = false,
}: ModalBaseProps) {

    if (!isOpen) return null;
    const handleModalClick = (e: React.MouseEvent) => e.stopPropagation();

    return (
        <div
            className="fixed inset-0 z-50 bg-gray-900 bg-opacity-70 flex justify-center items-center p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto"
                onClick={handleModalClick}
            >
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                </div>

                <div className="p-6">
                    {children}
                </div>

                {!hideFooter && (
                    <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
                        <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
                            Cancelar
                        </Button>

                        {onConfirm && (
                            <Button
                                variant="primary"
                                onClick={onConfirm}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Salvando...' : confirmText}
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
