import type PersonData from "../types/Person";
import api from "./api";

export const personService = {
  list: async () => {
    const response = await api.get("/pessoas");
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/pessoas/${id}`);
    return response.data;
  },

  create: async (data: PersonData) => {
    const response = await api.post("/pessoas", data);
    return response.data;
  },

  update: async (id: number, data: PersonData) => {
    const response = await api.put(`/pessoas/${id}`, data);
    return response.data;
  },

  remove: async (id: number) => {
    const response = await api.delete(`/pessoas/${id}`);
    return response.data;
  },
};
