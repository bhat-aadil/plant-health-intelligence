
import {
  Dna,
  Activity,
  Microscope,
  ShieldCheck,
  ClipboardList,
  Clipboard
} from "lucide-react";

function SkeletonLine({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-stone-200/70 ${className}`}
    />
  );
}

function SectionHeading({
  number,
  title,
  descriptionWidth = "w-3/4",
}: {
  number: string;
  title: string;
  descriptionWidth?: string;
}) {
  const icons = {
    "01": Dna,
    "02": Activity,
    "03": Microscope,
    "04": ShieldCheck,
  };

  const Icon = icons[number as keyof typeof icons];

  return (
    <div className="flex items-start gap-3 border-b border-[#E5E7DC] pb-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#52764C]">
        <Icon size={21} strokeWidth={1.7} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#77946E]">
          Section {number}
        </p>

        <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#173D2B] sm:text-xl">
          {title}
        </h3>

        <div className="mt-2">
          <SkeletonLine className={`h-3 max-w-full ${descriptionWidth}`} />
        </div>
      </div>
    </div>
  );
}

function ConditionCard() {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-stone-200/80 bg-white p-4">
      <SkeletonLine className="h-9 w-9 shrink-0 rounded-lg bg-[#E5EDE0]" />

      <div className="min-w-0 flex-1 space-y-2">
        <SkeletonLine className="h-3 w-28" />
        <SkeletonLine className="h-4 w-4/5" />
        <SkeletonLine className="h-3 w-2/3" />
      </div>
    </div>
  );
}

function RecommendationCard({
  warm = false,
}: {
  warm?: boolean;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-[#E5E7DC] bg-white">
      <div
        className={`flex items-start gap-3 border-b p-4 ${
          warm
            ? "border-[#EEE4D9] bg-[#FAF6F0]"
            : "border-[#E5EDE0] bg-[#F4F8F0]"
        }`}
      >
        <SkeletonLine
          className={`h-10 w-10 shrink-0 rounded-xl ${
            warm ? "bg-[#F0E6D8]" : "bg-[#E2ECDD]"
          }`}
        />

        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <SkeletonLine className="h-4 w-3/4" />
          <SkeletonLine className="h-3 w-full" />
        </div>
      </div>

      <div className="space-y-4 p-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex items-start gap-2.5">
            <div
              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                warm ? "bg-[#B28B5B]/50" : "bg-[#77946E]/50"
              }`}
            />

            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonLine className="h-3 w-full" />
              <SkeletonLine className="h-3 w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClipboardIcon() {
  return (
    <div className="flex h-5 w-5 shrink-0 items-center justify-center text-[#52764C]">
      <ShieldCheck size={19} strokeWidth={1.7} />
    </div>
  );
}

export default function ReportSkeleton() {
  return (
    <section
      role="status"
      aria-label="Generating plant health report"
      aria-busy="true"
      className="mx-auto w-full min-w-0 max-w-4xl animate-pulse"
    >
      {/* Loading heading */}
      <div className="mb-5 flex items-center gap-3 sm:mb-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#52764C]">
          <ClipboardList size={23} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold tracking-tight text-[#173D2B] sm:text-xl">
            Generating your report
          </h2>

          <p className="mt-1 text-sm leading-5 text-stone-500">
            Examining your specimen and preparing insights...
          </p>
        </div>

        <div className="hidden h-2 w-2 shrink-0 rounded-full bg-[#77946E] sm:block" />
      </div>

      {/* Main report card */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-[#E5E7DC] bg-white shadow-[0_4px_24px_rgba(23,61,43,0.04)] sm:rounded-3xl">
        {/* Report header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E8EAE1] bg-[#FBFBF7] px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-2">
            <Clipboard size={17} className="shrink-0 text-[#77946E]" />

            <span className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-[#52764C]">
              Plant Health Report
            </span>
          </div>

          <SkeletonLine className="h-5 w-16 shrink-0 rounded-full bg-[#E8EDE3]" />
        </div>

        <div className="space-y-7 p-4 sm:space-y-9 sm:p-6 lg:p-8">
          {/* SECTION 01: IDENTIFICATION */}
          <section className="min-w-0 space-y-5">
            <SectionHeading
              number="01"
              title="Taxonomic Classification"
              descriptionWidth="w-4/5"
            />

            {/* Scientific name and confidence */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="min-w-0 rounded-2xl border border-[#DDE7D7] bg-[#F5F8F1] p-4 sm:p-5">
                <SkeletonLine className="h-3 w-24 bg-[#DDE7D7]" />
                <SkeletonLine className="mt-3 h-6 w-4/5 bg-[#E4EADD]" />
                <SkeletonLine className="mt-2 h-3 w-2/5" />
              </div>

              <div className="min-w-0 rounded-2xl border border-[#DDE7D7] bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <SkeletonLine className="h-3 w-32" />
                  <SkeletonLine className="h-5 w-10 bg-[#E4EADD]" />
                </div>

                <SkeletonLine className="mt-4 h-2.5 w-full rounded-full bg-[#E7EDE2]" />
                <SkeletonLine className="mt-3 h-3 w-4/5" />
              </div>
            </div>

            {/* Classification detail cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ConditionCard />
              <ConditionCard />
              <ConditionCard />
              <ConditionCard />
            </div>

            {/* Common names */}
            <div className="rounded-xl border border-stone-200/80 bg-white p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <SkeletonLine className="h-9 w-9 shrink-0 rounded-lg bg-[#E5EDE0]" />

                <div className="min-w-0 flex-1">
                  <SkeletonLine className="h-4 w-44 max-w-full" />

                  <div className="mt-3 flex flex-wrap gap-2">
                    <SkeletonLine className="h-7 w-20 rounded-full bg-[#E5EDE0]" />
                    <SkeletonLine className="h-7 w-24 rounded-full bg-[#E5EDE0]" />
                    <SkeletonLine className="h-7 w-16 rounded-full bg-[#E5EDE0]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Growing conditions */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#E4E8D8] bg-[#F8F7EF] p-4 sm:p-5">
              <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#EDEEDD]" />

              <div className="min-w-0 flex-1 space-y-3 pt-1">
                <SkeletonLine className="h-4 w-48 max-w-full bg-[#E4EADD]" />
                <SkeletonLine className="h-3 w-full" />
                <SkeletonLine className="h-3 w-4/5" />
              </div>
            </div>
          </section>

          {/* SECTION 02: STRUCTURAL ANALYSIS */}
          <section className="min-w-0 space-y-5">
            <SectionHeading
              number="02"
              title="Crop Structural Vigor Evaluation"
              descriptionWidth="w-3/4"
            />

            {/* Vigor index */}
            <div className="rounded-2xl border border-[#DCE7D5] bg-[#F0F5EC] p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <SkeletonLine className="h-11 w-11 shrink-0 rounded-xl bg-white" />

                  <div className="min-w-0 space-y-2">
                    <SkeletonLine className="h-4 w-44 max-w-full bg-[#E4EADD]" />
                    <SkeletonLine className="h-3 w-24 bg-[#E4EADD]" />
                  </div>
                </div>

                <SkeletonLine className="h-10 w-24 bg-[#E4EADD]" />
              </div>

              <SkeletonLine className="mt-5 h-3 w-full rounded-full bg-white" />

              <div className="mt-3 flex justify-between gap-2">
                <SkeletonLine className="h-3 w-14" />
                <SkeletonLine className="h-3 w-16" />
                <SkeletonLine className="h-3 w-14" />
              </div>
            </div>

            {/* Foliage and stem/fruit condition */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              <ConditionCard />
              <ConditionCard />
            </div>

            {/* Environmental stressors */}
            <div className="rounded-2xl border border-[#E9DCC6] bg-[#FCF8F0] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#F4E8D4]" />

                <div className="min-w-0 flex-1">
                  <SkeletonLine className="h-4 w-40 max-w-full bg-[#E9DCC6]" />
                  <SkeletonLine className="mt-2 h-3 w-4/5" />

                  <div className="mt-4 flex flex-wrap gap-2">
                    <SkeletonLine className="h-7 w-24 rounded-lg bg-[#F1EBDD]" />
                    <SkeletonLine className="h-7 w-28 rounded-lg bg-[#F1EBDD]" />
                    <SkeletonLine className="h-7 w-20 rounded-lg bg-[#F1EBDD]" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 03: DIAGNOSIS */}
          <section className="min-w-0 space-y-5">
            <SectionHeading
              number="03"
              title="Pathological Diagnosis"
              descriptionWidth="w-4/5"
            />

            {/* Disease status */}
            <div className="rounded-2xl border border-[#E5E7DC] bg-[#FBFBF7] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <SkeletonLine className="h-11 w-11 shrink-0 rounded-xl bg-[#E5EDE0]" />

                <div className="min-w-0 flex-1 space-y-3">
                  <SkeletonLine className="h-7 w-48 max-w-full rounded-full bg-[#E4EADD]" />
                  <SkeletonLine className="h-3 w-28" />
                  <SkeletonLine className="h-6 w-3/4 max-w-64 bg-[#E4EADD]" />
                </div>
              </div>
            </div>

            {/* Pathogen and severity */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ConditionCard />
              <ConditionCard />
            </div>

            {/* Symptoms */}
            <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#F7F1E5]" />

                <div className="min-w-0 flex-1">
                  <SkeletonLine className="h-4 w-48 max-w-full" />
                  <SkeletonLine className="mt-2 h-3 w-3/4" />

                  <div className="mt-5 space-y-4">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="flex gap-3">
                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77946E]/50" />

                        <div className="min-w-0 flex-1 space-y-2">
                          <SkeletonLine className="h-3 w-full" />
                          <SkeletonLine className="h-3 w-4/5" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Transmission risk */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#DCE5E8] bg-[#F5F8F8] p-4 sm:p-5">
              <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#E4ECEC]" />

              <div className="min-w-0 flex-1 space-y-3 pt-1">
                <SkeletonLine className="h-4 w-36 max-w-full bg-[#DCE5E8]" />
                <SkeletonLine className="h-3 w-full" />
                <SkeletonLine className="h-3 w-3/4" />
              </div>
            </div>
          </section>

          {/* SECTION 04: TREATMENT */}
          <section className="min-w-0 space-y-5">
            <SectionHeading
              number="04"
              title="Actionable Remediation Roadmap"
              descriptionWidth="w-4/5"
            />

            {/* Immediate actions */}
            <div className="overflow-hidden rounded-2xl border border-[#E9D5CB] bg-white">
              <div className="flex items-start gap-3 border-b border-[#F0E3DC] bg-[#FCF5F1] p-4 sm:p-5">
                <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#F5E3DA]" />

                <div className="min-w-0 flex-1 space-y-2 pt-1">
                  <SkeletonLine className="h-4 w-32 bg-[#E9D5CB]" />
                  <SkeletonLine className="h-3 w-4/5" />
                </div>

                <SkeletonLine className="hidden h-6 w-20 rounded-full bg-[#F5E3DA] sm:block" />
              </div>

              <div className="space-y-5 p-4 sm:p-5">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <SkeletonLine className="h-7 w-7 shrink-0 rounded-lg bg-[#F5E3DA]" />

                    <div className="min-w-0 flex-1 space-y-2 pt-1">
                      <SkeletonLine className="h-3 w-full" />
                      <SkeletonLine className="h-3 w-4/5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Long-term care */}
            <div className="overflow-hidden rounded-2xl border border-[#DCE7D5] bg-white">
              <div className="flex items-start gap-3 border-b border-[#E5EDE0] bg-[#F4F8F0] p-4 sm:p-5">
                <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#E2ECDD]" />

                <div className="min-w-0 flex-1 space-y-2 pt-1">
                  <SkeletonLine className="h-4 w-52 max-w-full bg-[#E4EADD]" />
                  <SkeletonLine className="h-3 w-4/5" />
                </div>
              </div>

              <div className="space-y-4 p-4 sm:p-5">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <SkeletonLine className="h-5 w-5 shrink-0 rounded-full bg-[#E5EDE0]" />

                    <div className="min-w-0 flex-1 space-y-2 pt-1">
                      <SkeletonLine className="h-3 w-full" />
                      <SkeletonLine className="h-3 w-4/5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Organic and chemical treatment options */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <ClipboardIcon />
                <SkeletonLine className="h-5 w-36 bg-[#E4EADD]" />
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <RecommendationCard />
                <RecommendationCard warm />
              </div>
            </div>
          </section>

          {/* REPORT FOOTER: PRINT ACTION */}
          <div className="no-print flex flex-col gap-3 border-t border-[#E5E7DC] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <SkeletonLine className="h-9 w-9 shrink-0 rounded-xl bg-[#E5EDE0]" />

              <div className="min-w-0 flex-1 space-y-2">
                <SkeletonLine className="h-4 w-44 max-w-full" />
                <SkeletonLine className="h-3 w-36 max-w-full" />
              </div>
            </div>

            <SkeletonLine className="h-11 w-full rounded-xl bg-[#E4EADD] sm:w-48" />
          </div>

          {/* REPORT FOOTER: SAFETY DISCLAIMER */}
          <div className="rounded-2xl border border-[#E9D5CB] bg-[#FCF7F3] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <SkeletonLine className="h-10 w-10 shrink-0 rounded-xl bg-[#F5E3DA]" />

              <div className="min-w-0 flex-1 space-y-3">
                <SkeletonLine className="h-4 w-64 max-w-full bg-[#E9D5CB]" />
                <SkeletonLine className="h-3 w-full" />
                <SkeletonLine className="h-3 w-full" />
                <SkeletonLine className="h-3 w-5/6" />
                <SkeletonLine className="h-3 w-4/5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen-reader announcement */}
      <span className="sr-only">
        Your plant health report is being generated. Please wait.
      </span>
    </section>
  );
}

