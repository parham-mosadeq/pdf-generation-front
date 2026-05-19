import { useEffect, useMemo, useState } from "react";
import htmlContent from "./a.html?raw";
import { LazyPrintPage } from "./LazyPrint";
import "./preview.css";
import { batchPrint } from "./utils";

export default function PrintInView() {
  const [isPrinting, setIsPrinting] = useState(false);

  const documents = useMemo(() => Array(1000).fill(htmlContent), []);

  // useEffect(() => {
  //   const beforePrint = () => {
  //     setIsPrinting(true);
  //   };

  //   const afterPrint = () => {
  //     setIsPrinting(false);
  //   };

  //   window.addEventListener("beforeprint", beforePrint);

  //   window.addEventListener("afterprint", afterPrint);

  //   return () => {
  //     window.removeEventListener("beforeprint", beforePrint);

  //     window.removeEventListener("afterprint", afterPrint);
  //   };
  // }, []);

  async function handlePrint() {
    await batchPrint(documents, 500);
  }

  return (
    <main className="print-preview-container">
      <button onClick={handlePrint}>print</button>
      {documents.map((document, idx) => (
        <LazyPrintPage idx={idx + 1} html={document} forceRender={isPrinting} />
      ))}
    </main>
  );
}
