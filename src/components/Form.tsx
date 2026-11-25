import type { Dispatch, SetStateAction } from "react";
import {UploadCloud, Camera, CloudCheck } from "lucide-react";
import Preview from "./Preview";
type FormProps = {
  previewUrls: string[];
  userDescription: string;
  setUserDescription: Dispatch<SetStateAction<string>>;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  removeImage: (indexToRemove: number) => void;
  imageFiles: File[];
  loading: boolean;
  analyzeSpecimen: (e: React.FormEvent) => void;
};

export default function Form({
  previewUrls,
  userDescription,
  setUserDescription,
  handleFileChange,
  removeImage,
  imageFiles,
  loading,
  analyzeSpecimen,
}: FormProps) {
  return ( 
    <section className="mb-6 rounded-2xl border border-[#E5E7DC] bg-white p-4 shadow-[0_4px_20px_rgba(23,61,43,0.04)] sm:mb-8 sm:rounded-3xl sm:p-6 lg:p-7">
      <form
        onSubmit={analyzeSpecimen}
        className="flex flex-col gap-5 sm:gap-6"
      >
        {/* MULTI-FILE SELECTOR / SNAPPING BOX */}
        <div className="flex flex-col items-center rounded-xl border-2 border-dashed border-[#B8CBB2] bg-[#F8FAF6] px-4 py-7 text-center transition-colors hover:border-[#77946E] hover:bg-[#F2F6EE] sm:rounded-2xl sm:px-8 sm:py-9">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#315B39] sm:h-14 sm:w-14">
            
            <CloudCheck/>
          </div>

          <h2 className="text-base font-semibold tracking-tight text-[#173D2B] sm:text-lg">
            Upload your specimen
          </h2>

          <p className="mt-1.5 max-w-md text-sm leading-6 text-stone-500">
            Capture or upload images of leaves, stems, roots, fruits, or other
            plant parts for analysis
          </p>

         <div className="mt-5 w-full max-w-md block md:hidden">
            <label
              htmlFor="camera-input"
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#DCE5D6] bg-[#E7EFE3] px-5 py-4 text-sm font-semibold text-[#315B39] shadow-sm transition hover:bg-[#DCE8D7] active:scale-95"
            >
              <Camera size={24} strokeWidth={1.8} />

              <span>Capture</span>
            </label>

            <input
              id="camera-input"
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Other */}
          <div className="mt-5 w-full max-w-md">
            <label
              htmlFor="upload-input"
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#DCE5D6] bg-[#E7EFE3] px-5 py-4 text-sm font-semibold text-[#315B39] shadow-sm transition hover:bg-[#DCE8D7] active:scale-95"
            >
              <UploadCloud size={24} strokeWidth={1.8} />

              <span>Upload</span>
            </label>
            <input
              id="upload-input"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden" 
            />
          </div>


          <p className="mt-3 text-xs text-stone-400">
            For best results, use clear, well-lit images from multiple angles
          </p>
        </div>

        {/* PREVIEW GRID for Uploaded or Captured Images */}
        {previewUrls.length > 0 && (
          <Preview previewUrls={previewUrls} removeImage={removeImage} />
        )}

        {/* OPTIONAL DESCRIPTION */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="specimen-observations"
            className="text-sm font-semibold text-[#294531]"
          >
            Additional observations
            <span className="ml-1 font-normal text-stone-400">(Optional)</span>
          </label>

          <p className="text-xs leading-5 text-stone-500 sm:text-sm">
            Share any symptoms or environmental details that might help with the
            assessment.
          </p>

          <textarea
            id="specimen-observations"
            value={userDescription}
            onChange={(e) => setUserDescription(e.target.value)}
            placeholder="Describe soil type, watering routines, when symptoms first appeared, or recent weather changes..."
            className="min-h-24 w-full resize-y rounded-xl border border-[#D9DED4] bg-[#FDFDFB] px-4 py-3 text-sm leading-6 text-[#24392B] outline-none transition placeholder:text-stone-400 hover:border-[#B8CBB2] focus:border-[#77946E] focus:ring-2 focus:ring-[#DCE8D7]"
          />
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading || imageFiles.length === 0}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#173D2B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245536] focus:outline-none focus:ring-2 focus:ring-[#77946E] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500 disabled:shadow-none sm:text-base"
        >
          {loading
            ? `Analyzing ${imageFiles.length} Target Specimen Angles...`
            : `Analyze Profile (${imageFiles.length} Views Loaded)`}
        </button>
      </form>
    </section>
  );
}
