import type { ComprehensiveReport } from "../types/types";

type Report = {
  report: ComprehensiveReport;
  url:string
};

import {
  Dna,
  Leaf,
  MapPin,
  Sprout,
  ThermometerSun,
  DnaIcon,
  TreePine,
} from "lucide-react";

export default function Identification({ report,url }: Report) {
  const identification = report.identification;

  const details = [
    {
      label: "Family",
      value: identification.family,
      icon: TreePine,
    },
    {
      label: "Genus",
      value: identification.genus,
      icon: DnaIcon,
    },
    ...(identification.varietyCultivar
      ? [
          {
            label: "Cultivar / Variety",
            value: identification.varietyCultivar,
            icon: Sprout,
          },
        ]
      : []),
    ...(identification.nativeRange
      ? [
          {
            label: "Native Range",
            value: identification.nativeRange,
            icon: MapPin,
          },
        ]
      : []),
  ];

  return (
    <section className="min-w-0 space-y-5 sm:space-y-6">
      {/* Section heading */}
      <div className="flex items-start gap-3 border-b border-[#E5E7DC] pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#315B39]">
          <Dna size={21} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#77946E]">
            Section 01 · Identification
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#173D2B] sm:text-xl">
            Taxonomic Classification
          </h3>
          <p className="mt-1 text-sm leading-5 text-stone-500">
            Botanical identity and classification details
          </p>
        </div>
        <div  className="group relative h-28 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 shadow-sm sm:h-32">
           <img
              src={url}
              alt={`Specimen`}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
        </div>
      </div>

      {/* Scientific name and confidence */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-[#DDE7D7] bg-[#F5F8F1] p-4 sm:p-5">
          <p className="text-xs font-medium text-stone-500">Scientific Name</p>

          <p className="mt-2 wrap-break-words text-base font-semibold italic leading-6 text-[#315B39] sm:text-lg">
            {identification.scientificName}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#DDE7D7] bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-stone-500">
              Identification Confidence
            </p>
            <span className="text-sm font-bold tabular-nums text-[#315B39]">
              {identification.confidenceScore}%
            </span>
          </div>

          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-[#E7EDE2]"
            role="progressbar"
            aria-label="Identification confidence"
            aria-valuenow={identification.confidenceScore}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#63865B] transition-[width] duration-500"
              style={{
                width: `${Math.min(
                  100,
                  Math.max(0, Number(identification.confidenceScore) || 0),
                )}%`,
              }}
            />
          </div>

          <p className="mt-2 text-xs text-stone-400">
            Estimated identification confidence
          </p>
        </div>
      </div>

      {/* Classification details */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {details.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-stone-200/80 bg-white p-4 transition-colors hover:border-[#D1DFCA]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F4EC] text-[#557451]">
              <Icon size={18} strokeWidth={1.7} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-stone-500">{label}</p>
              <p className="mt-1 wrap-break-word text-sm font-semibold leading-6 text-[#294531]">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Common names */}
      {identification.commonNames && identification.commonNames.length > 0 && (
        <div className="rounded-xl border border-stone-200/80 bg-white p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F4EC] text-[#557451]">
              <Leaf size={18} strokeWidth={1.7} />
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-[#294531]">
                Recognized Common Names
              </h4>

              <div className="mt-3 flex flex-wrap gap-2">
                {identification.commonNames.map((name, index) => (
                  <span
                    key={`${name}-${index}`}
                    className="inline-flex max-w-full wrap-break-word rounded-full border border-[#DDE7D7] bg-[#F5F8F1] px-3 py-1.5 text-xs font-medium text-[#456340]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ideal growing conditions */}
      {identification.idealGrowingConditions && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#E4E8D8] bg-[#F8F7EF] p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDEEDD] text-[#727746]">
            <ThermometerSun size={20} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-[#35482E]">
              Ideal Growing Conditions
            </h4>

            <p className="mt-1.5 wrap-break-word text-sm leading-6 text-stone-600">
              {identification.idealGrowingConditions}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
