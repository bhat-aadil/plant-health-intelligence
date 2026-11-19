import type { ComprehensiveReport } from "../types/types";

type RejectionProps = {
  report: ComprehensiveReport;
};

import { AlertTriangle, Camera, Leaf } from "lucide-react";

export default function RejectionController({ report }: RejectionProps) {
  return (
    <article
      role="alert"
      aria-labelledby="rejection-heading"
      className="relative min-w-0 overflow-hidden rounded-2xl border border-[#E9D5CB] bg-[#FCF7F3] p-4 shadow-sm sm:p-6"
    >
      {/* Subtle botanical accent */}
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#F5E3DA]/60 sm:h-32 sm:w-32"
      />

      <div className="relative flex items-start gap-3 sm:gap-4">
        {/* Alert icon */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9D5CB] bg-white text-[#A65336] sm:h-12 sm:w-12">
          <AlertTriangle size={23} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          {/* Heading */}
          <div className="flex flex-wrap items-center gap-2">
            <h3
              id="rejection-heading"
              className="text-base font-semibold tracking-tight text-[#873F2C] sm:text-lg"
            >
              Diagnostic Alert
            </h3>

            <span className="inline-flex items-center rounded-full border border-[#E9D5CB] bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A65336]">
              Review Image
            </span>
          </div>

          {/* Explanation */}
          <p className="mt-2 text-sm leading-6 text-[#79594D] sm:text-[15px]">
            {report.rejectionReason ||
              "The system determined that the uploaded picture is blurry, structurally insufficient, or is not an image of a plant, vegetable, or fruit specimen. Please realign the sample frame and try again."}
          </p>

          {/* Helpful guidance */}
          <div className="mt-4 rounded-xl border border-[#E9D5CB]/70 bg-white p-3.5 sm:p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#294531]">
              <Camera size={17} className="shrink-0 text-[#52764C]" />
              Tips for a better scan
            </p>

            <ul className="mt-3 space-y-2.5 text-sm leading-5 text-stone-600">
              <li className="flex items-start gap-2.5">
                <Leaf size={16} className="mt-0.5 shrink-0 text-[#77946E]" />
                <span>
                  <strong className="font-medium text-[#294531]">
                    Capture a plant specimen.
                  </strong>{" "}
                  Include a leaf, stem, fruit, or other relevant plant part.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Camera size={16} className="mt-0.5 shrink-0 text-[#77946E]" />
                <span>
                  <strong className="font-medium text-[#294531]">
                    Improve image clarity.
                  </strong>{" "}
                  Use good lighting, keep the camera steady, and focus on the
                  specimen.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
