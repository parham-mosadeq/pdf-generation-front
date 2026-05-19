export function printDocuments(documents: string[]) {
  const html = documents
    .map((doc) => `<div class="print-page">${doc}</div>`)
    .join("");

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";

  document.body.appendChild(iframe);

  const doc = iframe.contentDocument!;
  doc.open();
  doc.write(`
    <html>
      <head>
        <style>
          .print-page {
            page-break-after: always;
            break-after: page;
          }
        </style>
      </head>
      <body>${html}</body>
    </html>
  `);
  doc.close();

  iframe.contentWindow!.print();
}
