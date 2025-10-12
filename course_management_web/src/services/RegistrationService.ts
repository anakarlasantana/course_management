import type { RegistrationFormData } from "../validation/RegistrationSchema";
import api from "./api";

export const registrationService = {
    list: async () => {
        const response = await api.get("/inscricoes");
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get(`/inscricoes/${id}`);
        return response.data;
    },

    create: async (data: RegistrationFormData ) => {
        const response = await api.post("/inscricoes", data);
        return response.data;
    },

    update: async (
        id: number, data: RegistrationFormData ) => {
        const response = await api.put(`/inscricoes/${id}`, data);
        return response.data;
    },

    remove: async (id: number) => {
        const response = await api.delete(`/inscricoes/${id}`);
        return response.data;
    },
};
