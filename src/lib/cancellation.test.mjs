import { test } from "node:test";
import assert from "node:assert/strict";
import { cancellationSchema } from "./cancellation.ts";

const student = { name: "Student", day: "monday", time: "16:30" };

test("accepts a parent's request for multiple students", () => {
  const result = cancellationSchema.safeParse({
    role: "parent",
    parentName: " Parent ",
    effectiveDate: "2027-01-15",
    students: [student, { ...student, name: "Second student" }],
  });
  assert.equal(result.success, true);
  assert.equal(result.data.parentName, "Parent");
});

test("requires a parent name and exactly one student for a student request", () => {
  assert.equal(cancellationSchema.safeParse({
    role: "parent",
    parentName: " ",
    effectiveDate: "2027-01-15",
    students: [student],
  }).success, false);
  assert.equal(cancellationSchema.safeParse({
    role: "student",
    effectiveDate: "2027-01-15",
    students: [student, student],
  }).success, false);
});

test("rejects invalid cancellation dates and lesson details", () => {
  const request = {
    role: "student",
    effectiveDate: "2027-01-15",
    students: [student],
  };
  assert.equal(cancellationSchema.safeParse({ ...request, effectiveDate: "2027-02-30" }).success, false);
  assert.equal(cancellationSchema.safeParse({ ...request, students: [{ ...student, day: "other" }] }).success, false);
  assert.equal(cancellationSchema.safeParse({ ...request, students: [{ ...student, time: "25:00" }] }).success, false);
  assert.equal(cancellationSchema.safeParse({ ...request, students: [{ ...student, name: " " }] }).success, false);
});
