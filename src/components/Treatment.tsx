import type { ComprehensiveReport } from "../types/types";

type Report = {
  report: ComprehensiveReport;
};

import {
  ShieldCheck,
  Clock,
  Sprout,
  Leaf,
  FlaskConical,
  CheckCircle2,
  Pipette
} from "lucide-react";

export default function Treatment({ report }: Report) {
  const remediation = report.remediation;

  return (
    <section className="min-w-0 space-y-5 sm:space-y-6 mt-10">
      {/* Section heading */}
      <div className="flex items-start gap-3 border-b border-[#E5E7DC] pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#315B39]">
          <ShieldCheck size={21} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#77946E]">
            Section 04 · Treatment
          </p>

          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#173D2B] sm:text-xl">
            Actionable Remediation Roadmap
          </h3>

          <p className="mt-1 text-sm leading-5 text-stone-500">
            Practical steps to address current concerns and support long-term
            plant health
          </p>
        </div>
      </div>

      {/* Immediate actions */}
      <div className="overflow-hidden rounded-2xl border border-[#E9D5CB] bg-white">
        <div className="flex items-start gap-3 border-b border-[#F0E3DC] bg-[#FCF5F1] p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5E3DA] text-[#A65336]">
            <Clock size={20} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-[#873F2C] sm:text-base">
              Urgent Triage
            </h4>

            <p className="mt-1 text-xs leading-5 text-[#986F60]">
              Immediate actions to address the identified condition
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-[#E9D5CB] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#A65336] sm:text-xs">
            Immediate
          </span>
        </div>

        <ol className="space-y-4 p-4 sm:p-5">
          {remediation.immediateActions.map((act, aIdx) => (
            <li key={aIdx} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F7EDE7] text-xs font-bold text-[#A65336]">
                {aIdx + 1}
              </span>

              <p className="min-w-0 flex-1 wrap-break-word pt-0.5 text-sm leading-6 text-stone-600">
                <span className="font-semibold text-[#294531]">
                  {/* {act.split(":")[0]}: */}
                  {act}
                </span>
                {/* {act.split(":")[1] || ""} */}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Long-term preventive management */}
      <div className="overflow-hidden rounded-2xl border border-[#DCE7D5] bg-white">
        <div className="flex items-start gap-3 border-b border-[#E5EDE0] bg-[#F4F8F0] p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECDD] text-[#52764C]">
            <Sprout size={21} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-semibold text-[#294531] sm:text-base">
              Long-Term Preventive Management
            </h4>

            <p className="mt-1 text-xs leading-5 text-stone-500">
              Long-term care adjustments to help maintain healthy growth
            </p>
          </div>
        </div>

        <ul className="space-y-3 p-4 sm:p-5">
          {remediation.longTermCareAdjustments.map((care, cIdx) => (
            <li key={cIdx} className="flex items-start gap-3">
              <CheckCircle2
                size={19}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-[#77946E]"
              />

              <span className="min-w-0 wrap-break-word text-sm leading-6 text-stone-600">
                {care}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Treatment options */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <Pipette size={19} className="text-[#52764C]" />

          <h4 className="text-base font-semibold tracking-tight text-[#173D2B]">
            Treatment Options
          </h4>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Organic treatment */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#DCE7D5] bg-white">
            <div className="flex items-start gap-3 border-b border-[#E5EDE0] bg-[#F4F8F0] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E2ECDD] text-[#52764C]">
                <Leaf size={21} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1">
                <h5 className="text-sm font-semibold text-[#294531]">
                  Organic Treatment Solutions
                </h5>

                <p className="mt-1 text-xs leading-5 text-stone-500">
                  Organic and biologically oriented options
                </p>
              </div>
            </div>

            <ul className="space-y-3 p-4">
              {remediation.organicTreatmentOptions.map((org, oIdx) => (
                <li key={oIdx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77946E]" />

                  <span className="min-w-0 wrap-break-word text-sm leading-6 text-stone-600">
                    {org}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Chemical treatment */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#E8DED2] bg-white">
            <div className="flex items-start gap-3 border-b border-[#EEE4D9] bg-[#FAF6F0] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E6D8] text-[#946A38]">
                <FlaskConical size={21} strokeWidth={1.7} />
              </div>

              <div className="min-w-0 flex-1">
                <h5 className="text-sm font-semibold text-[#634B30]">
                  Chemical Treatment Routes
                </h5>

                <p className="mt-1 text-xs leading-5 text-stone-500">
                  Chemical control options, where appropriate
                </p>
              </div>
            </div>

            <ul className="space-y-3 p-4">
              {remediation.chemicalTreatmentOptions.map((chem, chIdx) => (
                <li key={chIdx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B28B5B]" />

                  <span className="min-w-0 wrap-break-word text-sm leading-6 text-stone-600">
                    {chem}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Responsible treatment note */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E5E7DC] bg-[#F8F8F2] p-4">
        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#63865B]" />

        <p className="text-xs leading-5 text-stone-600 sm:text-sm">
          <span className="font-semibold text-[#294531]">
            Responsible plant care:
          </span>{" "}
          Confirm the diagnosis before applying treatments. Follow product
          labels, crop-specific approvals, protective equipment guidance, and
          applicable local regulations when using pesticides or other chemical
          products.
        </p>
      </div>
    </section>
  );
}
