import prisma from "../../prisma";
import { CourseRepository } from "./repository";
import { CourseService } from "./service";
import { CourseController } from "./controller";

const courseRepository = new CourseRepository(prisma);
const courseService = new CourseService(courseRepository);
const courseController = new CourseController(courseService);

export { courseController };
