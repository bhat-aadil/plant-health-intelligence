
import { useEffect } from "react";
import { X } from "lucide-react";
import logo from "../assets/brand.png";
type ReportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  canClose?: boolean;
};

export default function ReportModal({
  isOpen,
  onClose,
  children,
  canClose = true,
}: ReportModalProps) {  
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && canClose) {
        onClose();
      }
    }; 

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, canClose, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14251A]/40 p-0 backdrop-blur-sm transition-opacity duration-300 sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && canClose) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Plant health diagnostic result"
        className="relative flex h-full max-h-[100dvh] w-full min-w-0 flex-col overflow-hidden bg-[#F8F7F0] shadow-2xl animate-modal-in sm:h-auto sm:max-h-[92dvh] sm:max-w-5xl sm:rounded-2xl"
      >
        {/* Modal header */}
        <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-[#E5E7DC] bg-white/95 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#315B39]">
              <img src={logo} alt="logo" />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-[#173D2B] sm:text-base">
                FlanZen AI
              </h2>
              <p className="text-[10px] font-medium uppercase tracking-[0.13em] text-[#77946E]">
                Plant Health Intelligence
              </p>
            </div>
          </div>

          {canClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close diagnostic modal"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-[#F0F2E9] hover:text-[#244C32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63865B]"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Children components */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </div>
    </div> 
  );
}
