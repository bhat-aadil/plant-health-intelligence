import type { ComprehensiveReport } from "../types/types";

type Report = {
  report: ComprehensiveReport;
};

import {
  Microscope,
  ShieldCheck,
  ShieldAlert,
  Bug,
  Activity,
  AlertTriangle,
  Virus,
  Waypoints,
  Wind,
} from "lucide-react";

export default function Diagnosis({ report }: Report) {
  const diagnosis = report.diagnosis;
  const hasDisease = diagnosis.hasDiseaseOrPest;

  const severityStyles =
    diagnosis.severityLevel === "Severe"
      ? "border-red-200 bg-red-50 text-red-800"
      : diagnosis.severityLevel === "Moderate"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-yellow-200 bg-yellow-50 text-yellow-800";

  return (
    <section className="min-w-0 space-y-5 sm:space-y-6 mt-10">
      {/* Section heading */}
      <div className="flex items-start gap-3 border-b border-[#E5E7DC] pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#315B39]">
          <Microscope size={21} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#77946E]">
            Section 03 · Diagnosis
          </p>

          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#173D2B] sm:text-xl">
            Pathological Diagnosis
          </h3>

          <p className="mt-1 text-sm leading-5 text-stone-500">
            Assessment of potential diseases, pests, and observed symptoms
          </p>
        </div>
      </div>

      {/* Disease status */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 ${
          hasDisease
            ? "border-red-200 bg-red-50/70"
            : "border-[#DCE7D5] bg-[#F3F7EF]"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              hasDisease
                ? "bg-red-100 text-red-700"
                : "bg-[#E1EBDD] text-[#315B39]"
            }`}
          >
            {hasDisease ? (
              <ShieldAlert size={23} strokeWidth={1.7} />
            ) : (
              <ShieldCheck size={23} strokeWidth={1.7} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <span
              className={`inline-flex max-w-full items-center rounded-full border px-3 py-1.5 text-[10px] font-bold tracking-[0.08em] sm:text-xs ${
                hasDisease
                  ? "border-red-200 bg-white/70 text-red-800"
                  : "border-[#D4E3CC] bg-white/70 text-[#315B39]"
              }`}
            >
              {hasDisease
                ? "PATHOLOGY DETECTED"
                : "HEALTHY"}
            </span>

            <p className="mt-3 text-xs font-medium text-stone-500">
              Condition Identified
            </p>

            <h4
              className={`mt-1 wrap-break-word text-lg font-semibold leading-6 tracking-tight sm:text-xl ${
                hasDisease ? "text-red-800" : "text-[#315B39]"
              }`}
            >
              {diagnosis.primaryConditionName}
            </h4>
          </div>
        </div>
      </div>

      {/* Diagnostic classifications */}
      {(diagnosis.pathogenType && diagnosis.pathogenType !== "None") ||
      (diagnosis.severityLevel && diagnosis.severityLevel !== "None") ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {diagnosis.pathogenType && diagnosis.pathogenType !== "None" && (
            <div className="flex min-w-0 items-start gap-3 rounded-xl border border-stone-200/80 bg-white p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F4EC] text-[#557451]">
                <Bug size={19} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-stone-500">
                  Pathogen Type
                </p>

                <p className="mt-1.5 wrap-break-word text-sm font-semibold leading-6 text-[#294531]">
                  {diagnosis.pathogenType}
                </p>
              </div>
            </div>
          )}

          {diagnosis.severityLevel && diagnosis.severityLevel !== "None" && (
            <div className="flex min-w-0 items-start gap-3 rounded-xl border border-stone-200/80 bg-white p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F1E5] text-[#946A38]">
                <Activity size={19} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-stone-500">
                  Severity Level
                </p>

                <span
                  className={`mt-1.5 inline-flex max-w-full items-center rounded-lg border px-2.5 py-1 text-xs font-semibold ${severityStyles}`}
                >
                  {diagnosis.severityLevel}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : null}

      {/* Observed symptoms */}
      {diagnosis.observedSymptomsText &&
        diagnosis.observedSymptomsText.length > 0 && (
          <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F1E5] text-[#946A38]">
                <AlertTriangle size={20} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-[#294531]">
                  Observed Clinical Symptoms
                </h4>

                <p className="mt-1 text-xs leading-5 text-stone-500">
                  Symptoms reported by the diagnostic assessment
                </p>

                <ul className="mt-4 space-y-3">
                  {diagnosis.observedSymptomsText.map((sym, symIdx) => (
                    <li
                      key={symIdx}
                      className="flex items-start gap-3 text-sm leading-6 text-stone-600"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77946E]" />
                      <span className="min-w-0 wrap-break-word">{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

      {/* Transmission risk */}
      {diagnosis.transmissionRisk && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#DCE5E8] bg-[#F5F8F8] p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECEC] text-[#48676A]">
            <Wind size={20} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-[#29484A]">
              Transmission Risk
            </h4>

            <p className="mt-1.5 wrap-break-word text-sm leading-6 text-stone-600">
              {diagnosis.transmissionRisk}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
