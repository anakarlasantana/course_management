import express from 'express';
import cors from 'cors';
import { errorMiddleware } from './middleware/error.middleware';
import { loggerMiddleware } from './middleware/logger.middleware';

import personRoutes from './features/person/route';
import courseRoutes from './features/course/route';
import registrationRoutes from './features/registration/route'

import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use('/pessoas', personRoutes);
app.use('/cursos', courseRoutes);
app.use('/inscricoes', registrationRoutes);


const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API de Gerenciamentos de Cursos",
            version: "1.0.0",
            description: "Documentação da API",
        },
        servers: [
            { url: 'http://localhost:3333/' }
        ]
    },
    apis: ['./features/**/*.ts']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorMiddleware);

export default app;
