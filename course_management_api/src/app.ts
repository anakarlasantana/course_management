import express from 'express';
import cors from 'cors';
import { errorMiddleware } from './middleware/error.middleware';
import { loggerMiddleware } from './middleware/logger.middleware';

import personRoutes from './features/person/route';
import courseRoutes from './features/course/route';
import registrationRoutes from './features/registration/route'

import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./swagger";

const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use('/pessoas', personRoutes);
app.use('/cursos', courseRoutes);
app.use('/inscricoes', registrationRoutes);
app.get('/', (req, res) => {
  res.send('API Gerenciador de cursos! Acesse /api-docs para documentação.');
});


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(errorMiddleware);

export default app;
