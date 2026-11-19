import type { ComprehensiveReport } from "../types/types";

type Report = {
  report: ComprehensiveReport;
};

import { Activity, Leaf, Sprout, AlertTriangle, Flower2 } from "lucide-react";

export default function StructuralAnalysis({ report }: Report) {
  const analysis = report.analysis;

  const vigorScore = Number(analysis.overallVigorScore) || 0;
  const normalizedScore = Math.min(100, Math.max(0, vigorScore));

  const vigorColor =
    vigorScore > 75
      ? {
          bar: "bg-[#63865B]",
          text: "text-[#315B39]",
          surface: "bg-[#F0F5EC]",
          border: "border-[#DCE7D5]",
          label: "Strong vigor",
        }
      : vigorScore > 45
        ? {
            bar: "bg-amber-500",
            text: "text-amber-700",
            surface: "bg-amber-50",
            border: "border-amber-200",
            label: "Moderate vigor",
          }
        : {
            bar: "bg-red-500",
            text: "text-red-700",
            surface: "bg-red-50",
            border: "border-red-200",
            label: "Low vigor",
          };

  const conditionCards = [
    {
      label: "Foliage Condition",
      value: analysis.foliageCondition,
      icon: Leaf,
      iconStyle: "bg-[#E5EDE0] text-[#52764C]",
    },
    {
      label: "Stem / Fruit Cluster Status",
      value: analysis.stemOrFruitCondition,
      icon: Flower2,
      iconStyle: "bg-[#F1EBDD] text-[#987443]",
    },
  ]; 

  return (
    <section className="min-w-0 space-y-5 sm:space-y-6 mt-10">
      {/* Section heading */}
      <div className="flex items-start gap-3 border-b border-[#E5E7DC] pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#315B39]">
          <Activity size={21} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#77946E]">
            Section 02 · Structural Analysis
          </p>

          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#173D2B] sm:text-xl">
            Crop Structural Vigor Evaluation
          </h3>

          <p className="mt-1 text-sm leading-5 text-stone-500">
            An overview of plant vitality, visible condition, and environmental
            stress
          </p>
        </div>
      </div>

      {/* Overall vigor score */}
      <div
        className={`rounded-2xl border ${vigorColor.border} ${vigorColor.surface} p-4 sm:p-6`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#52764C] shadow-sm">
              <Sprout size={23} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#294531]">
                Overall Plant Vigor Index
              </p>

              <p className={`mt-1 text-xs font-medium ${vigorColor.text}`}>
                {vigorColor.label}
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-1 sm:justify-end">
            <span
              className={`text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${vigorColor.text}`}
            >
              {analysis.overallVigorScore}
            </span>

            <span className="text-sm font-medium text-stone-500">/ 100</span>
          </div>
        </div>

        {/* Vigor progress bar */}
        <div
          className="mt-5 h-3 w-full overflow-hidden rounded-full bg-white/80 ring-1 ring-black/3"
          role="progressbar"
          aria-label="Overall plant vigor"
          aria-valuenow={normalizedScore}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full ${vigorColor.bar} transition-[width] duration-700 ease-out`}
            style={{ width: `${normalizedScore}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between text-[11px] font-medium text-stone-400">
          <span>Low vigor</span>
          <span>Moderate</span>
          <span>High vigor</span>
        </div>
      </div>

      {/* Structural condition cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {conditionCards.map(({ label, value, icon: Icon, iconStyle }) => (
          <div
            key={label}
            className="flex min-w-0 items-start gap-3 rounded-2xl border border-stone-200/80 bg-white p-4 transition-colors hover:border-[#D1DFCA] sm:p-5"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
            >
              <Icon size={20} strokeWidth={1.7} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium leading-5 text-stone-500">
                {label}
              </p>

              <p className="mt-1.5 wrap-break text-sm font-semibold leading-6 text-[#294531]">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Environmental stressors */}
      {analysis.environmentalStressors &&
        analysis.environmentalStressors.length > 0 && (
          <div className="rounded-2xl border border-[#E9DCC6] bg-[#FCF8F0] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4E8D4] text-[#946A38]">
                <AlertTriangle size={20} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-[#6F4C26]">
                  Environmental Stressors
                </h4>

                <p className="mt-1 text-xs leading-5 text-[#8A7356]">
                  Potential environmental factors affecting plant development
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {analysis.environmentalStressors.map((stress, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex max-w-full wrap-break rounded-lg border border-[#E9D6B8] bg-white/80 px-3 py-1.5 text-xs font-semibold leading-5 text-[#865923]"
                    >
                      {stress}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
    </section>
  );
}
