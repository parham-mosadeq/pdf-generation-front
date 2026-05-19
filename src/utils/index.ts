export const getMemoryInfo = () => {
  const memory = (
    performance as Performance & {
      memory?: {
        usedJSHeapSize: number;
        totalJSHeapSize: number;
        jsHeapSizeLimit: number;
      };
    }
  ).memory;

  if (!memory) {
    return null;
  }

  const toMB = (bytes: number) => (bytes / 1024 / 1024).toFixed(2);

  return {
    usedJSHeapSize: `${toMB(memory.usedJSHeapSize)} MB`,
    totalJSHeapSize: `${toMB(memory.totalJSHeapSize)} MB`,
    jsHeapSizeLimit: `${toMB(memory.jsHeapSizeLimit)} MB`,
  };
};

export function chunkArray<T>(items: T[], size: number): T[][] {
  const result: T[][] = [];

  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }

  return result;
}

// printBatch.ts
//
// This version works reliably even when:
/// - Saving as PDF
// - No physical printer is connected
// - Using Chrome/Edge
//
// Why your previous version failed:
// `window.afterprint` is not reliable for iframe printing.
// Instead, we listen on the iframe's own window.

export async function printBatch(documents: string[], idx: number) {
  return new Promise<void>((resolve) => {
    const iframe = document.createElement("iframe");

    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.style.visibility = "hidden";

    document.body.appendChild(iframe);

    const html = documents
      .map(
        (document) => `
          <section class="print-page">
            ${document}
          </section>
        `
      )
      .join("");

    const iframeDocument = iframe.contentDocument!;
    iframeDocument.open();
    iframeDocument.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Batch ${idx}</title>
          <style>
            @page {
              size: A4;
              margin: 0;
            }

            html,
            body {
              margin: 0;
              padding: 0;
            }

            .print-page {
              page-break-after: always;
              break-after: page;
              break-inside: avoid;
            }

            .print-page:last-child {
              page-break-after: auto;
              break-after: auto;
            }
          </style>
        </head>
        <body>
          ${html}
        </body>
      </html>
    `);
    iframeDocument.close();

    const iframeWindow = iframe.contentWindow!;

    const cleanup = () => {
      iframeWindow.removeEventListener("afterprint", handleAfterPrint);

      // Small delay to avoid race conditions in Chrome
      setTimeout(() => {
        iframe.remove();
        resolve();
      }, 300);
    };

    const handleAfterPrint = () => {
      cleanup();
    };

    // Fallback: if afterprint never fires,
    // resolve when window regains focus.
    const handleFocus = () => {
      window.removeEventListener("focus", handleFocus);

      // Wait briefly; if afterprint already fired,
      // cleanup has already run.
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          cleanup();
        }
      }, 500);
    };

    window.addEventListener("focus", handleFocus);
    iframeWindow.addEventListener("afterprint", handleAfterPrint);

    // Ensure content is ready
    setTimeout(() => {
      iframeWindow.focus();
      iframeWindow.print();
    }, 300);
  });
}

export async function batchPrint(documents: string[], batchSize = 100) {
  const batches = chunkArray(documents, batchSize);

  for (let index = 0; index < batches.length; index++) {
    await printBatch(batches[index], index);

    // const shouldContinue = window.confirm(
    //   `Batch ${index + 1} of ${
    //     batches.length
    //   } completed.\n\nContinue to the next batch?`
    // );

    // if (!shouldContinue) {
    //   break;
    // }
  }
}
