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

  create: async (data: { name: string; description: string }) => {
    const response = await api.post("/cursos", data);
    return response.data;
  },

  update: async (id: number, data: { name: string; description: string }) => {
    const response = await api.put(`/cursos/${id}`, data);
    return response.data;
  },

  remove: async (id: number) => {
    const response = await api.delete(`/cursos/${id}`);
    return response.data;
  },
};
