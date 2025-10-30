import * as z from "zod";

export const courseSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "O nome do curso é obrigatório"),
  description: z.string().min(1, "A descrição é obrigatória"),
  time: z.number().positive("A carga horária é obrigatória"),
  start_date: z.string().refine(val => !isNaN(Date.parse(val)), "Data de início inválida"),
  end_date: z.string().refine(val => !isNaN(Date.parse(val)), "Data de término inválida"),
});

export const CreateCourseSchema = courseSchema.omit({ id: true });

z.globalRegistry.add(courseSchema, { id: "Course" });
z.globalRegistry.add(CreateCourseSchema, { id: "CreateCourse" });

export const CourseJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.Course;
export const CreateCourseJsonSchema = z.toJSONSchema(z.globalRegistry, { reused: "inline" }).schemas.CreateCourse;

export type Course = z.infer<typeof courseSchema>;
export type CreateCourse = z.infer<typeof CreateCourseJsonSchema>;
