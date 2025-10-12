import type { CourseFormData } from "../validation/CourseSchema";
import api from "./api";

export const courseService = {
  list: async () => {
    const response = await api.get("/cursos");
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/cursos/${id}`);
    return response.data;
  },

  create: async (data: CourseFormData) => {
    const response = await api.post("/cursos", data);
    return response.data;
  },

  update: async (id: number, data: CourseFormData) => {
    const response = await api.put(`/cursos/${id}`, data);
    return response.data;
  },

  remove: async (id: number) => {
    const response = await api.delete(`/cursos/${id}`);
    return response.data;
  },
};
