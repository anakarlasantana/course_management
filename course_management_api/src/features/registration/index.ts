import prisma from "../../prisma";
import { RegistrationRepository } from "./respository";
import { RegistrationService } from "./service";
import { RegistrationController } from "./controller";

const registrationRepository = new RegistrationRepository(prisma);
const registrationService = new RegistrationService(registrationRepository);
const registrationController = new RegistrationController(registrationService);

export { registrationController };
