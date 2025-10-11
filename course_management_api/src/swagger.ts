import { CourseJsonSchema, CreateCourseJsonSchema } from "./features/course/type";
import { PersonJsonSchema, CreatePersonJsonSchema } from "./features/person/type";
import { RegistrationJsonSchema, RegistrationFilterJsonSchema, CreateRegistrationJsonSchema } from "./features/registration/type";

export const swaggerDocument = {
  openapi: "3.0.3",
  info: {
    title: "API Gerenciador de Cursos",
    version: "1.0.0",
    description: "Documentação da API com todas as rotas CRUD"
  },
  servers: [
    { url: "http://localhost:3333", description: "Servidor local" }
  ],
  components: {
    schemas: {
      Course: CourseJsonSchema,
      CreateCourse: CreateCourseJsonSchema,
      Person: PersonJsonSchema,
      CreatePerson: CreatePersonJsonSchema,
      Registration: RegistrationJsonSchema,
      RegistrationFilter: RegistrationFilterJsonSchema,
      CreateRegistration: CreateRegistrationJsonSchema
    },
    parameters: {
      idParam: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "number" }
      }
    }
  },
  paths: {
    "/cursos": {
      get: {
        summary: "Listar cursos",
        responses: {
          200: {
            description: "Lista de cursos",
            content: {
              "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Course" } } }
            }
          }
        }
      },
      post: {
        summary: "Criar curso",
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/CreateCourse" } }
          }
        },
        responses: {
          201: { description: "Curso criado", content: { "application/json": { schema: { $ref: "#/components/schemas/Course" } } } },
          400: { description: "Erro de validação" }
        }
      }
    },
    "/cursos/{id}": {
      get: {
        summary: "Buscar curso por ID",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        responses: {
          200: { description: "Curso encontrado", content: { "application/json": { schema: { $ref: "#/components/schemas/Course" } } } },
          404: { description: "Curso não encontrado" }
        }
      },
      put: {
        summary: "Atualizar curso",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/CreateCourse" } } }
        },
        responses: {
          200: { description: "Curso atualizado", content: { "application/json": { schema: { $ref: "#/components/schemas/Course" } } } },
          404: { description: "Curso não encontrado" },
          400: { description: "Erro de validação" }
        }
      },
      delete: {
        summary: "Remover curso",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        responses: {
          204: { description: "Curso removido com sucesso" },
          404: { description: "Curso não encontrado" }
        }
      }
    },
    "/pessoas": {
      get: {
        summary: "Listar pessoas",
        responses: {
          200: { description: "Lista de pessoas", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Person" } } } } }
        }
      },
      post: {
        summary: "Criar pessoa",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Person" } } }
        },
        responses: {
          201: { description: "Pessoa criada", content: { "application/json": { schema: { $ref: "#/components/schemas/Person" } } } },
          400: { description: "Erro de validação" }
        }
      }
    },
    "/pessoas/{id}": {
      get: {
        summary: "Buscar pessoa por ID",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        responses: {
          200: { description: "Pessoa encontrada", content: { "application/json": { schema: { $ref: "#/components/schemas/Person" } } } },
          404: { description: "Pessoa não encontrada" }
        }
      },
      put: {
        summary: "Atualizar pessoa",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Person" } } } },
        responses: {
          200: { description: "Pessoa atualizada", content: { "application/json": { schema: { $ref: "#/components/schemas/Person" } } } },
          404: { description: "Pessoa não encontrada" },
          400: { description: "Erro de validação" }
        }
      },
      delete: {
        summary: "Remover pessoa",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        responses: {
          204: { description: "Pessoa removida com sucesso" },
          404: { description: "Pessoa não encontrada" }
        }
      }
    },
    "/inscricoes": {
      get: {
        summary: "Listar inscrições",
        responses: {
          200: { description: "Lista de inscrições", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Registration" } } } } }
        }
      },
      post: {
        summary: "Criar inscrição",
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/CreateRegistration" } } } },
        responses: {
          201: { description: "Inscrição criada", content: { "application/json": { schema: { $ref: "#/components/schemas/Registration" } } } },
          400: { description: "Erro de validação" }
        }
      }
    },
    "/inscricoes/{id}": {
      put: {
        summary: "Atualizar status da inscrição",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Registration" } } } },
        responses: {
          200: { description: "Status atualizado", content: { "application/json": { schema: { $ref: "#/components/schemas/Registration" } } } },
          404: { description: "Inscrição não encontrada" },
          400: { description: "Erro de validação" }
        }
      },
      delete: {
        summary: "Remover inscrição",
        parameters: [{ $ref: "#/components/parameters/idParam" }],
        responses: {
          204: { description: "Inscrição removida com sucesso" },
          404: { description: "Inscrição não encontrada" }
        }
      }
    }
  }
};
