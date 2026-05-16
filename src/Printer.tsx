import invoiceHtml from "./a.html?raw";
import { getMemoryInfo } from "./utils";

const COPIES = 1;
const MAX_PAGES_PER_BATCH = 1;
const PAGE_BREAK = '<div style="page-break-after: always;"></div>';
const BATCH_DELAY = 2000;
const PRINT_SPOOL_WAIT = 10000; // Wait for print job to spool

import IranYekan from "./assets/IRANYekanRegular.ttf";
import gardeshgariFontBase64 from "./assets/font.base";
import { bNazaninBase64, bYekanBase64 } from "./assets/bTri.base";

export default function PrintExample() {
  const handlePrint = async () => {
    const overallStartTime = performance.now();
    const totalBatches = Math.ceil(COPIES / MAX_PAGES_PER_BATCH);

    console.log("========================================");
    console.log("STARTING BULK PRINT (KIOSK MODE)");
    console.log(`Total copies: ${COPIES}`);
    console.log(`Max pages per batch: ${MAX_PAGES_PER_BATCH}`);
    console.log(`Total batches: ${totalBatches}`);
    console.log("========================================");

    console.log("=== INITIAL MEMORY ===");
    console.table(getMemoryInfo());

    for (let batchIndex = 0; batchIndex < totalBatches; batchIndex++) {
      const batchStartTime = performance.now();
      const start = batchIndex * MAX_PAGES_PER_BATCH;
      const end = Math.min(start + MAX_PAGES_PER_BATCH, COPIES);
      const copiesInBatch = end - start;

      console.log("");
      console.log(
        `========== BATCH ${
          batchIndex + 1
        }/${totalBatches} (${copiesInBatch} pages) ==========`
      );

      console.log("Memory before batch:");
      console.table(getMemoryInfo());

      // Generate batch content
      let batchContent = "";
      for (let i = 0; i < copiesInBatch; i++) {
        batchContent += invoiceHtml;
        if (i < copiesInBatch - 1) {
          batchContent += PAGE_BREAK;
        }
      }

      console.log("Memory after HTML generation:");
      console.table(getMemoryInfo());

      const printWindow = window.open("", "_blank");

      if (!printWindow) {
        console.error("Failed to open print window");
        continue;
      }
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>تست</title>
            <style>

              @font-face {
                 font-family: "byekan";
                 src: url("data:font/ttf;base64,${bNazaninBase64}") format('woff');
              }
      
              @media print {
                @page {
                  @bottom-right {
                    content: '';
                  }
                  

                  @bottom-center {
                    content: '';
                  }

                  @bottom-left {
                    content: '';
                  }


                  @top-right {
                    content: '';
                  }
                  

                  @top-center {
                    content: '';
                  }

                  @top-left {
                    content: '';
                  }
                }
              }
              @page {
                size: A5;
                margin: 10mm;
              }

              body {
                margin: 0;
                padding: 0;
                font-family: byekan;
              }
     
    
            </style>
          </head>
          <body>
            ${batchContent}
          </body>
        </html>
      `);

      printWindow.document.close();

      // Clear batch content immediately
      batchContent = "";

      console.log("Memory after document write:");
      console.table(getMemoryInfo());

      // Wait for window load and trigger print
      await new Promise<void>((resolve) => {
        printWindow.onload = () => {
          console.log(
            `Batch ${batchIndex + 1}: Window loaded, triggering print...`
          );

          setTimeout(() => {
            try {
              printWindow.print();
              console.log(`Batch ${batchIndex + 1}: Print dialog triggered`);
            } catch (e) {
              console.error("Print error:", e);
            }

            // Wait for print job to spool before closing window
            console.log(
              `Batch ${
                batchIndex + 1
              }: Waiting ${PRINT_SPOOL_WAIT}ms for print job to spool...`
            );
            setTimeout(() => {
              try {
                printWindow.close();
                console.log(`Batch ${batchIndex + 1}: Print window closed`);
              } catch (e) {
                console.warn("Error closing print window:", e);
              }
              resolve();
            }, PRINT_SPOOL_WAIT);
          }, 500);
        };

        // Fallback timeout
        setTimeout(() => {
          console.warn(`Batch ${batchIndex + 1}: Fallback timeout triggered`);
          try {
            printWindow.close();
          } catch {
            // ignore
          }
          resolve();
        }, PRINT_SPOOL_WAIT + 5000);
      });

      console.log("Memory after print:");
      console.table(getMemoryInfo());

      const batchDuration = performance.now() - batchStartTime;
      console.log(
        `Batch ${batchIndex + 1} completed in ${batchDuration.toFixed(2)} ms`
      );

      // Wait before next batch
      if (batchIndex < totalBatches - 1) {
        console.log(`Waiting ${BATCH_DELAY}ms before next batch...`);
        await new Promise((resolve) => setTimeout(resolve, BATCH_DELAY));
      }
    }

    console.log("");
    console.log("========================================");
    console.log("ALL BATCHES COMPLETED");
    console.log(
      `Total time: ${(performance.now() - overallStartTime).toFixed(2)} ms`
    );
    console.log("Final memory:");
    console.table(getMemoryInfo());
    console.log("========================================");
  };

  return (
    <button onClick={handlePrint}>
      Print {COPIES.toLocaleString()} Copies
    </button>
  );
}
