import { NextResponse } from "next/server";
import { Resend } from "resend";
import { cancellationSchema } from "@/lib/cancellation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const result = cancellationSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Invalid cancellation request" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return NextResponse.json({ error: "Email service is not configured" }, { status: 500 });
  }

  const cancellation = result.data;
  const students = cancellation.students.map((student, index) =>
    [
      `Student ${index + 1}: ${student.name}`,
      `Lesson day: ${student.day}`,
      `Lesson time: ${student.time}`,
    ].join("\n"),
  );

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Website Cancellation <noreply@pianoatempo.ca>",
      to: "info.pianoatempo@gmail.com",
      subject: "New lesson cancellation request",
      text: [
        `Submitted by: ${cancellation.role}`,
        ...(cancellation.role === "parent" ? [`Parent name: ${cancellation.parentName}`] : []),
        `Cancellation effective date: ${cancellation.effectiveDate}`,
        "",
        students.join("\n\n"),
      ].join("\n"),
    });

    if (error) {
      console.error("Cancellation email error:", error);
      return NextResponse.json({ error: "Failed to send cancellation request" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Cancellation email error:", error);
    return NextResponse.json({ error: "Failed to send cancellation request" }, { status: 500 });
  }
}
