import React from 'react';
import Input from '../../../components/TextField'; 
import type PersonData from '../../../types/Person';


interface PersonFormProps {
    formData: PersonData;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function PersonForm({ formData, onChange }: PersonFormProps) {
    
    return (
        <div className="space-y-4">
            <Input 
                label="Nome Completo" 
                name="nome"
                placeholder="Ex: João da Silva"
                value={formData.name}
                onChange={onChange}
            />
            <Input 
                label="CPF" 
                name="cpf"
                placeholder="000.000.000-00"
                value={formData.cpf}
                onChange={onChange}
                maxLength={14}
            />
            <Input 
                label="E-mail" 
                name="email" 
                type="email"
                placeholder="exemplo@dominio.com"
                value={formData.email}
                onChange={onChange}
            />
        </div>
    );
}
