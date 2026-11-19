type ErrorProps = {
  errorMessage: string | null;
};
import { AlertCircle } from "lucide-react";
export default function ErrorCard({ errorMessage }: ErrorProps) {
  return (
    <>
      <div
        role="alert"
        className="mb-6 flex items-start gap-3 rounded-xl border border-red-200/80 border-l-4 border-l-red-600 bg-red-50/80 px-4 py-4 text-red-900 shadow-sm sm:mb-8 sm:px-5"
      >
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-700">
          <AlertCircle size={20} strokeWidth={2} />
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold tracking-tight text-red-900 sm:text-base">
            Execution Interrupted
          </h4>

          <p className="mt-1 wrap-break-word text-sm leading-6 text-red-800">
            {errorMessage}
          </p>
        </div>
      </div>
    </>
  );
}
