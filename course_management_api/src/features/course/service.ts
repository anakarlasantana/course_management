import { CourseRepository } from './repository';
import { Course, courseSchema } from './type';

export class CourseService {
  constructor(private readonly courseRepository: CourseRepository) {}

  async createCourse(data: Course) {
    const validatedData = courseSchema.parse(data);
    return this.courseRepository.create(validatedData);
  }

  async listCourses() {
    return this.courseRepository.findAll();
  }

  async getCourseById(id: number) {
    const course = await this.courseRepository.findById(id);
    if (!course) throw new Error('Curso não encontrado.');
    return course;
  }

  async updateCourse(id: number, data: Course) {
    await this.getCourseById(id);
    const validatedData = courseSchema.parse(data);
    return this.courseRepository.update(id, validatedData);
  }

  async deleteCourse(id: number) {
    await this.getCourseById(id);
    return this.courseRepository.delete(id);
  }
}
