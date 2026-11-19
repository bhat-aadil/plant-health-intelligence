type PreviewProps = {
    previewUrls:string[],
    removeImage:(indexToRemove: number)=>void
}
export default function Preview({previewUrls, removeImage}:PreviewProps){
    return(
        <div className="mt-1 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {previewUrls.map((url, idx) => (
          <div
            key={idx}
            className="group relative h-28 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 shadow-sm sm:h-32"
          >
            <img
              src={url}
              alt={`Specimen angle ${idx + 1}`}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />

            <button
              type="button"
              onClick={() => removeImage(idx)}
              aria-label={`Remove image ${idx + 1}`}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#173D2B]/90 text-sm text-white shadow-sm transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    )
}