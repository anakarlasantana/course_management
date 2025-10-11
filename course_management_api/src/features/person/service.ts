import { PersonRepository } from "./repository";
import { Person, personSchema } from "./type";

export class PersonService {
  constructor(private readonly personRepository: PersonRepository) {}

  async listPeople() {
    return this.personRepository.findAll();
  }

  async getPersonById(id: number) {
    const person = await this.personRepository.findById(id);
    if (!person) throw new Error("Pessoa não encontrada.");
    return person;
  }

  async createPerson(data: Person) {
    const validatedData = personSchema.parse(data);
    return this.personRepository.create(validatedData);
  }

  async updatePerson(id: number, data: Person) {
    await this.getPersonById(id);
    const validatedData = personSchema.parse(data);
    return this.personRepository.update(id, validatedData);
  }

  async deletePerson(id: number) {
    await this.getPersonById(id);
    return this.personRepository.delete(id);
  }
}
