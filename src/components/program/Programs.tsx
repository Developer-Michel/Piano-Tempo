"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type CourseFormat = "private" | "group";
type CourseTone =
  | "playful"
  | "balanced"
  | "lively"
  | "high-contrast"
  | "restrained";

type CourseOption = {
  id: string;
  destination: CourseFormat;
  tone: CourseTone;
};

const COURSE_OPTIONS: Record<CourseFormat, CourseOption[]> = {
  private: [
    {
      id: "children",
      destination: "private",
      tone: "playful",
    },
    {
      id: "teens",
      destination: "private",
      tone: "high-contrast",
    },
    {
      id: "adults",
      destination: "private",
      tone: "restrained",
    },
    {
      id: "seniors",
      destination: "private",
      tone: "restrained",
    },
  ],
  group: [
    {
      id: "ages5to7",
      destination: "group",
      tone: "playful",
    },
    {
      id: "ages7to10",
      destination: "group",
      tone: "balanced",
    },
    {
      id: "ages10to13",
      destination: "group",
      tone: "lively",
    },
    {
      id: "ages13to17",
      destination: "group",
      tone: "high-contrast",
    },
    {
      id: "adults",
      destination: "group",
      tone: "restrained",
    },
    {
      id: "seniors",
      destination: "group",
      tone: "restrained",
    },
  ],
};

const LESSON_DESTINATIONS = {
  en: {
    private: "/en/piano-lessons/gatineau",
    group: "/en/groups-piano-lessons/gatineau",
  },
  fr: {
    private: "/fr/cours-de-piano/gatineau",
    group: "/fr/cours-de-piano-groupes/gatineau",
  },
} as const;

const TONE_STYLES: Record<CourseTone, string> = {
  playful: "font-serif text-xl tracking-wide sm:text-2xl",
  balanced: "font-sans text-lg font-semibold sm:text-xl",
  lively: "font-sans text-lg font-extrabold tracking-wide sm:text-xl",
  "high-contrast": "font-sans text-lg font-black tracking-wide sm:text-xl",
  restrained: "font-serif text-lg font-medium sm:text-xl",
};

export function Programs() {
  const t = useTranslations("home.programs");
  const locale = useLocale();
  const [selectedFormat, setSelectedFormat] = useState<CourseFormat | null>(null);
  const destinations =
    locale === "fr" ? LESSON_DESTINATIONS.fr : LESSON_DESTINATIONS.en;
  const selectedOptions = selectedFormat ? COURSE_OPTIONS[selectedFormat] : [];
  const optionLabels = selectedFormat
    ? (t.raw(`selector.options.${selectedFormat}`) as Record<string, string>)
    : {};

  return (
    <section
      id="programs"
      className="scroll-mt-20 bg-background py-24"
      data-testid="section-programs"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2
            className="mb-4 font-serif text-4xl text-foreground md:text-5xl"
            data-testid="text-programs-title"
          >
            {t("title")}
          </h2>
          <p
            className="font-serif text-xl text-gold"
            data-testid="text-programs-subtitle"
          >
            {t("subtitle")}
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <ToggleGroup
            type="single"
            value={selectedFormat ?? ""}
            onValueChange={(value) => {
              if (value) setSelectedFormat(value as CourseFormat);
            }}
            aria-label={t("selector.formatLabel")}
            className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {(["private", "group"] as const).map((format) => (
              <ToggleGroupItem
                key={format}
                value={format}
                aria-controls={
                  selectedFormat ? "piano-course-options" : undefined
                }
                data-testid={`button-course-format-${format}`}
                className="h-auto min-h-24 w-full justify-between rounded-md border-2 border-border bg-background p-5 text-left text-foreground hover:border-gold hover:bg-gold/5 hover:text-foreground focus-visible:ring-gold data-[state=on]:border-gold data-[state=on]:bg-gold/15 data-[state=on]:text-foreground sm:p-6"
              >
                <span className="font-serif text-2xl sm:text-3xl">
                  {t(`selector.formats.${format}`)}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-gold"
                />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          {selectedFormat && (
            <div
              id="piano-course-options"
              className="piano-keyboard-reveal mt-8"
              aria-live="polite"
              aria-atomic="false"
            >
              <div className="piano-case">
                <ul
                  aria-label={t(`selector.formats.${selectedFormat}`)}
                  className="piano-keys"
                >
                  {selectedOptions.map((option, index) => {
                    const hasBlackKey =
                      index < selectedOptions.length - 1 &&
                      index % 7 !== 2 &&
                      index % 7 !== 6;

                    return (
                      <li key={option.id} className="relative">
                        <Link
                          href={destinations[option.destination]}
                          data-testid={`course-option-${selectedFormat}-${option.id}`}
                          className="piano-white-key group/key flex min-h-[76px] items-center justify-between gap-4 py-4 pl-24 pr-5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold sm:min-h-[84px] sm:pl-36 sm:pr-7"
                        >
                          <span className={TONE_STYLES[option.tone]}>
                            {optionLabels[option.id]}
                          </span>
                          <ChevronRight
                            aria-hidden="true"
                            className="size-5 shrink-0 text-gold transition-transform duration-200 group-hover/key:translate-x-1 motion-reduce:transition-none"
                          />
                        </Link>
                        {hasBlackKey && (
                          <span
                            aria-hidden="true"
                            className="piano-black-key"
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
