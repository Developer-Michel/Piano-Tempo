import { z } from "zod";

export const lessonDays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

const studentSchema = z.object({
  name: z.string().trim().min(1).max(200),
  day: z.enum(lessonDays),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
});

export const cancellationSchema = z.discriminatedUnion("role", [
  z.object({
    role: z.literal("parent"),
    parentName: z.string().trim().min(1).max(200),
    effectiveDate: z.string().date(),
    students: z.array(studentSchema).min(1),
  }),
  z.object({
    role: z.literal("student"),
    effectiveDate: z.string().date(),
    students: z.array(studentSchema).length(1),
  }),
]);
