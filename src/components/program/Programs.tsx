"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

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
  hasBlackKey: boolean;
};

const COURSE_OPTIONS: Record<CourseFormat, CourseOption[]> = {
  private: [
    {
      id: "children",
      destination: "private",
      tone: "playful",
      hasBlackKey: true,
    },
    {
      id: "teens",
      destination: "private",
      tone: "high-contrast",
      hasBlackKey: false,
    },
    {
      id: "adults",
      destination: "private",
      tone: "restrained",
      hasBlackKey: true,
    },
    {
      id: "seniors",
      destination: "private",
      tone: "restrained",
      hasBlackKey: true,
    },
  ],
  group: [
    {
      id: "ages5to7",
      destination: "group",
      tone: "playful",
      hasBlackKey: true,
    },
    {
      id: "ages7to10",
      destination: "group",
      tone: "balanced",
      hasBlackKey: false,
    },
    {
      id: "ages10to13",
      destination: "group",
      tone: "lively",
      hasBlackKey: true,
    },
    {
      id: "ages13to17",
      destination: "group",
      tone: "high-contrast",
      hasBlackKey: true,
    },
    {
      id: "adults",
      destination: "group",
      tone: "restrained",
      hasBlackKey: false,
    },
    {
      id: "seniors",
      destination: "group",
      tone: "restrained",
      hasBlackKey: true,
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

const TONE_STYLES: Record<CourseTone, { label: string; key: string }> = {
  playful: {
    label: "font-serif text-xl tracking-wide sm:text-2xl",
    key: "h-8 w-12 rounded-r-full sm:w-16",
  },
  balanced: {
    label: "font-sans text-lg font-semibold sm:text-xl",
    key: "h-9 w-14 rounded-r-md sm:w-16",
  },
  lively: {
    label: "font-sans text-lg font-extrabold tracking-wide sm:text-xl",
    key: "h-10 w-16 rounded-r-md sm:w-20",
  },
  "high-contrast": {
    label: "font-sans text-lg font-black tracking-wide sm:text-xl",
    key: "h-11 w-20 rounded-r-sm sm:w-24",
  },
  restrained: {
    label: "font-serif text-lg font-medium sm:text-xl",
    key: "h-8 w-12 rounded-r-sm sm:w-16",
  },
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
              <ul
                aria-label={t(`selector.formats.${selectedFormat}`)}
                className="overflow-hidden rounded-md border-2 border-foreground/80 bg-foreground p-1"
              >
                {selectedOptions.map((option) => {
                  const tone = TONE_STYLES[option.tone];
                  const label = optionLabels[option.id];

                  return (
                    <li key={option.id}>
                      <Link
                        href={destinations[option.destination]}
                        data-testid={`course-option-${selectedFormat}-${option.id}`}
                        className={cn(
                          "group/key relative flex min-h-[76px] items-center justify-between gap-4 overflow-hidden border-b border-foreground/20 bg-background py-4 pl-20 pr-5 text-foreground transition-colors duration-200 last:border-b-0 hover:bg-gold/10 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold motion-reduce:transition-none sm:min-h-[84px] sm:pl-28 sm:pr-7",
                          option.tone === "playful" && "bg-secondary",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 bg-foreground shadow-[2px_2px_3px_rgba(0,0,0,0.2)] transition-colors",
                            tone.key,
                            !option.hasBlackKey && "invisible",
                          )}
                        />
                        <span className={tone.label}>{label}</span>
                        <ChevronRight
                          aria-hidden="true"
                          className="size-5 shrink-0 text-gold transition-transform duration-200 group-hover/key:translate-x-1 motion-reduce:transition-none"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
