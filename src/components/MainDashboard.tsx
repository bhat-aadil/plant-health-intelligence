import { Sprout, Leaf, Droplets } from "lucide-react";
import logo from "../assets/brand.png";
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { ComprehensiveReport } from "../types/types";

//Component imports
import Form from "./Form";
import ErrorCard from "./Error";
import ReportSkeleton from "./LoadingSkeleton";
import RejectionController from "./RejectionController";
import CompleteReport from "./CompleteReport";
import ReportModal from "./ReportModal"; 

export default function HomePage() {
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [userDescription, setUserDescription] = useState<string>("");

  const [report, setReport] = useState<ComprehensiveReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isResultModalOpen, setIsResultModalOpen] = useState(false);

  // Multiple image uploads or camera snaps
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      setImageFiles((prev) => [...prev, ...newFiles]);

      const newUrls = newFiles.map((file) => URL.createObjectURL(file));
      setPreviewUrls((prev) => [...prev, ...newUrls]);

      setReport(null);
      setErrorMessage(null);
    }
  };

  // Remove an image from array grid before analyzing 
  const removeImage = (indexToRemove: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  // Secure Backend Proxy Route Call

  const analyzeSpecimen = async (e: FormEvent) => {
    e.preventDefault();
    if (imageFiles.length === 0) return; 

    setLoading(true);
    setReport(null);
    setErrorMessage(null);
    setIsResultModalOpen(true);

    try {
      const formData = new FormData();

      // Append each image into backend field array mapping
      imageFiles.forEach((file) => {
        formData.append("images", file);
      });

      // Append the optional descriptive string context block
      formData.append("description", userDescription);

      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to complete diagnosis.");
      }

      const finalJsonReport: ComprehensiveReport = await response.json();
      setReport(finalJsonReport);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        err.message ||
          "An unresolved network disruption broke the analytical pipeline.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F6EF] text-[#173D2B]">
      {/* Header */}
      <header className="border-b border-[#E5E7DC]">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Brand */}
          <div aria-label="Verdant home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white sm:h-11 sm:w-11">
              {/* <Sprout size={25} strokeWidth={1.8} /> bg-[#173D2B]*/}
              <img src={logo} alt="logo" />
            </div>

            <div className="leading-tight">
              <span className="text-xl font-bold tracking-tight sm:text-2xl">
                FlanZen AI
              </span>
              <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.19em] text-stone-500 sm:text-[10px]">
                Plant Health intelligence 
              </p>
            </div>
          </div>

          {/* Header label */}
          <div className="hidden items-center gap-2 text-sm text-stone-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#77946E]" />
            Your AI-powered plant companion
          </div>

          {/* Mobile-friendly header accent */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE5D6] bg-white/70 sm:hidden">
            <Leaf size={17} className="text-[#557451]" />
          </div>
        </div>
      </header>

      {/* Main landing content */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pt-8">
        {/* Hero heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DCE5D6] bg-[#EDF2E8] px-3.5 py-2">
            <Sprout size={15} className="text-[#52764C]" />
            <span className="text-[11px] font-semibold tracking-wide text-[#456340] sm:text-xs">
              A NEW PERSPECTIVE ON PLANT HEALTH
            </span>
          </div>

          <h1 className="text-3xl font-semibold leading-[1.16] tracking-tight text-[#173D2B] sm:text-4xl md:text-5xl lg:text-6xl">
            Every plant has a story.
            <span className="mt-1 block text-[#78946F]">
              Let's understand yours.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-stone-600 sm:mt-6 sm:text-base sm:leading-7 lg:text-lg">
            Identify plants, uncover potential diseases, and discover better
            ways to care for them — all at one place.
          </p>
        </div>

        {/* Upload component area */}
        <div className="mx-auto mt-6 w-full max-w-3xl sm:mt-8 lg:mt-10">
          <Form
            previewUrls={previewUrls}
            userDescription={userDescription}
            setUserDescription={setUserDescription}
            imageFiles={imageFiles}
            handleFileChange={handleFileChange}
            removeImage={removeImage}
            analyzeSpecimen={analyzeSpecimen}
            loading={loading}
          />
        </div>

        {/* Diagnostic modal */}
        <ReportModal
          isOpen={isResultModalOpen}
          onClose={() => setIsResultModalOpen(false)}
          canClose={!loading}
        >
          {loading ? (
            <ReportSkeleton />
          ) : report &&
            (!report.isValidPlant || report.unclearOrInsufficient) ? (
            <RejectionController report={report} />
          ) : report ? (
            <CompleteReport report={report} />
          ) : (
            <ErrorCard errorMessage={errorMessage} />
          )}
        </ReportModal>

        {/* Three key benefits */}
        <div className="mx-auto mt-10 grid grid-cols-1 justify-center max-w-3xl gap-5 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-center justify-center gap-3 sm:flex-col sm:text-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#416A43]">
              <Sprout size={20} />
            </div>
            <div className="sm:mt-1">
              <h3 className="text-sm font-semibold text-[#294531]">Identify</h3>
              <p className="mt-1 text-xs leading-5 text-stone-500">
                Discover plant species
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:flex-col sm:text-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2E9D9] text-[#946A38]">
              <Leaf size={20} />
            </div>
            <div className="sm:mt-1">
              <h3 className="text-sm font-semibold text-[#294531]">
                Understand
              </h3>
              <p className="mt-1 text-xs leading-5 text-stone-500">
                Explore potential health issues
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:flex-col sm:text-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EAF1] text-[#4B6485]">
              <Droplets size={20} />
            </div>
            <div className="sm:mt-1">
              <h3 className="text-sm font-semibold text-[#294531]">Care</h3>
              <p className="mt-1 text-xs leading-5 text-stone-500">
                Learn prevention and care
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-[#E5E7DC] pt-6 text-center sm:mt-20">
          <p className="text-xs leading-5 text-stone-400">
            Thoughtful technology for healthier plants and greener growing
            &copy; FlanZen AI
          </p>
        </footer>
      </section>
    </main>
  );
}
