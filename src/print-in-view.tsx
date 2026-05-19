import { useMemo } from "react";
import htmlContent from "./a.html?raw";
import { LazyPrintPage } from "./LazyPrint";
import "./preview.css";
import { batchPrint } from "./utils";

export default function PrintInView() {
  const documents = useMemo(() => Array(1000).fill(htmlContent), []);

  async function handlePrint() {
    await batchPrint(documents, 500);
  }

  return (
    <main className="print-preview-container">
      <button onClick={handlePrint}>print</button>
      {documents.map((document, idx) => (
        <LazyPrintPage idx={idx + 1} html={document} forceRender={false} />
      ))}
    </main>
  );
}
