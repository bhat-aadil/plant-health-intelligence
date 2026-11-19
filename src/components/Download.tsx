import { Printer, ShieldAlert, ClipboardList } from "lucide-react";

type DownloadProp = {
  reportRef: React.RefObject<HTMLDivElement | null>;
};

export default function Download({ reportRef }: DownloadProp) {
  const handleDownloadPDF = () => {
    const element = reportRef.current;
    if (!element) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the report.");
      return;
    }

    const styles = Array.from(
      document.querySelectorAll('link[rel="stylesheet"], style'),
    )
      .map((node) => node.outerHTML)
      .join("\n");

    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>FlanZen AI Plant Health Report</title>
        ${styles}
        <style>
          @page {
            size: A4 portrait;
            margin: 10mm;
          }

          body {
            background: white;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          * {
            box-sizing: border-box;
          }

          .report-container {
            width: 100%;
          }

          @media print {
            .no-print {
              display: none !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="report-container">
          ${element.outerHTML}
        </div>
      </body>
    </html>
  `);

    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  };
  return (
    <div id="diagnostic-report-card" className="min-w-0">
      {/* Report download / print action */}
      <div className="no-print mb-5 flex flex-col gap-3 border-t border-[#E5E7DC] pt-5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE0] text-[#52764C]">
            <ClipboardList size={19} strokeWidth={1.7} />
          </div>

          <div className="min-w-0">
            <h4 className="text-sm font-semibold text-[#173D2B]">
              Your Plant Health Report
            </h4>
            <p className="mt-0.5 text-xs leading-5 text-stone-500">
              Keep a copy for your records.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleDownloadPDF()}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#244C32] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#173D2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63865B] focus-visible:ring-offset-2 active:scale-[0.99] sm:w-auto"
        >
          <Printer size={18} strokeWidth={1.8} />
          <span>Download / Print Report</span>
        </button>
      </div>

      {/* Safety disclaimer */}
      <aside
        aria-labelledby="report-safety-heading"
        className="rounded-2xl border border-[#E9D5CB] bg-[#FCF7F3] p-4 sm:p-5"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5E3DA] text-[#A65336]">
            <ShieldAlert size={21} strokeWidth={1.7} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4
                id="report-safety-heading"
                className="text-sm font-bold leading-6 text-[#873F2C] sm:text-base"
              >
                Phytosanitary Safety & Regulatory Disclaimer
              </h4>

              <span className="inline-flex items-center rounded-full border border-[#E9D5CB] bg-white/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#A65336]">
                Important
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-[#79594D]">
              This diagnostic report is generated using automated computer
              vision for educational and analytical
              purposes. It is not a substitute for a professional plant
              pathology assessment. Before implementing recommended treatments,
              applying fungicides, pesticides, or other chemical interventions,
              consult qualified agricultural experts, local extension services,
              or plant pathology professionals. Always verify recommendations
              against applicable regional agricultural guidelines, environmental
              requirements, product labels, and local chemical-handling
              regulations.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

//------------------
//Here is an improved version that waits for the new document to load, waits for fonts and images, and then opens the print dialog.
//didnt use
// const handleDownloadPDF = () => {
//   const element = reportRef.current;
//   if (!element) return;

//   const printWindow = window.open("", "_blank");

//   if (!printWindow) {
//     alert("Please allow pop-ups to print the report.");
//     return;
//   }

//   const styles = Array.from(
//     document.querySelectorAll(
//       'link[rel="stylesheet"], style'
//     )
//   )
//     .map((node) => node.outerHTML)
//     .join("\n");

//   printWindow.document.write(`
//     <!DOCTYPE html>
//     <html>
//       <head>
//         <title>Verdant Plant Health Report</title>
//         <base href="${document.baseURI}">
//         ${styles}
//         <style>
//           @page {
//             size: A4 portrait;
//             margin: 10mm;
//           }

//           html {
//             -webkit-print-color-adjust: exact;
//             print-color-adjust: exact;
//           }

//           body {
//             background: white;
//             margin: 0;
//           }

//           *,
//           *::before,
//           *::after {
//             box-sizing: border-box;
//           }

//           .report-container {
//             width: 100%;
//           }

//           @media print {
//             .no-print {
//               display: none !important;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="report-container">
//           ${element.outerHTML}
//         </div>
//       </body>
//     </html>
//   `);

//   // Register the load handler before closing the document.
//   printWindow.onload = async () => {
//     try {
//       // Wait for web fonts, when supported.
//       if (printWindow.document.fonts?.ready) {
//         await printWindow.document.fonts.ready;
//       }

//       // Wait for images to finish loading.
//       const images = Array.from(
//         printWindow.document.images
//       );

//       await Promise.all(
//         images.map((img) => {
//           if (img.complete) {
//             return img.decode?.().catch(() => {});
//           }

//           return new Promise((resolve) => {
//             img.onload = resolve;
//             img.onerror = resolve;
//           });
//         })
//       );

//       printWindow.focus();
//       printWindow.print();
//     } catch (error) {
//       console.error("Failed to prepare report for printing:", error);
//     }
//   };

//   printWindow.document.close();
// };
