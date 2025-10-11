import prisma from "../../prisma";
import { PersonRepository } from "./repository";
import { PersonService } from "./service";
import { PersonController } from "./controller";

const personRepository = new PersonRepository(prisma);
const personService = new PersonService(personRepository);
const personController = new PersonController(personService);

export { personController };
