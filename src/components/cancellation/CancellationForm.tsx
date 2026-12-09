"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useFieldArray, useForm } from "react-hook-form";
import { lessonDays } from "@/lib/cancellation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Role = "parent" | "student";
type FormValues = {
  parentName: string;
  effectiveDate: string;
  students: { name: string; day: string; time: string }[];
};

const emptyStudent = { name: "", day: "", time: "" };
const inputClass = "border-gray-300 focus:border-gold";

export function CancellationForm() {
  const t = useTranslations("cancellation");
  const [role, setRole] = useState<Role | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      parentName: "",
      effectiveDate: "",
      students: [{ ...emptyStudent }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "students" });

  async function onSubmit(values: FormValues) {
    if (!role) return;
    setStatus("sending");
    const payload = role === "parent"
      ? { role, parentName: values.parentName, effectiveDate: values.effectiveDate, students: values.students }
      : { role, effectiveDate: values.effectiveDate, students: values.students.slice(0, 1) };

    try {
      const response = await fetch("/api/cancellation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Cancellation request failed");
      setStatus("success");
    } catch (error) {
      console.error("Cancellation request failed:", error);
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-white pt-36 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl md:text-5xl text-black mb-6">{t("title")}</h1>
        {status === "success" ? (
          <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-6 text-green-800">
            {t("success")}
          </p>
        ) : !role ? (
          <>
            <p className="font-sans text-gray-600 mb-6">{t("subtitle")}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {(["parent", "student"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRole(option)}
                  className="text-left rounded-xl border border-gray-200 p-6 hover:border-gold hover:shadow-md transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <span className="block font-serif text-2xl text-black mb-2">{t(option)}</span>
                  <span className="font-sans text-sm text-gray-600">{t(`${option}Description`)}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <button type="button" disabled={status === "sending"} onClick={() => { setRole(null); setStatus("idle"); }} className="mb-6 font-sans text-sm text-gold hover:text-gold/80 disabled:opacity-50">
              {t("back")}
            </button>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {role === "parent" && (
                <div>
                  <label htmlFor="parentName" className="block mb-2 font-sans text-gray-700">{t("parentName")}</label>
                  <Input id="parentName" {...register("parentName")} required pattern=".*\S.*" maxLength={200} className={inputClass} />
                </div>
              )}
              <div>
                <label htmlFor="effectiveDate" className="block mb-2 font-sans text-gray-700">{t("effectiveDate")}</label>
                <Input id="effectiveDate" type="date" {...register("effectiveDate")} required className={inputClass} />
              </div>
              {fields.map((field, index) => {
                if (role === "student" && index > 0) return null;
                return (
                  <fieldset key={field.id} className="space-y-4 rounded-xl border border-gray-200 p-6">
                    <legend className="font-serif text-xl px-2">{t("studentNumber", { number: index + 1 })}</legend>
                    <div>
                      <label htmlFor={`student-name-${field.id}`} className="block mb-2 font-sans text-gray-700">{t("studentName")}</label>
                      <Input id={`student-name-${field.id}`} {...register(`students.${index}.name`)} required pattern=".*\S.*" maxLength={200} className={inputClass} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor={`student-day-${field.id}`} className="block mb-2 font-sans text-gray-700">{t("lessonDay")}</label>
                        <select id={`student-day-${field.id}`} {...register(`students.${index}.day`)} required className="flex h-9 w-full rounded-md border border-gray-300 bg-transparent px-3 text-sm focus:border-gold">
                          <option value="">{t("chooseDay")}</option>
                          {lessonDays.map((day) => <option key={day} value={day}>{t(`days.${day}`)}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor={`student-time-${field.id}`} className="block mb-2 font-sans text-gray-700">{t("lessonTime")}</label>
                        <Input id={`student-time-${field.id}`} type="time" {...register(`students.${index}.time`)} required className={inputClass} />
                      </div>
                    </div>
                    {role === "parent" && fields.length > 1 && (
                      <button type="button" onClick={() => remove(index)} className="text-sm text-red-700 hover:underline">
                        {t("removeStudent", { number: index + 1 })}
                      </button>
                    )}
                  </fieldset>
                );
              })}
              {role === "parent" && (
                <Button type="button" variant="outline" onClick={() => append({ ...emptyStudent })}>{t("addStudent")}</Button>
              )}
              {status === "error" && <p role="alert" className="text-red-700">{t("error")}</p>}
              <div>
                <Button type="submit" disabled={status === "sending"} className="bg-gold hover:bg-gold-dark text-white">
                  {status === "sending" ? t("sending") : t("submit")}
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
