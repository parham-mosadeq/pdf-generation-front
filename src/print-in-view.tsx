import { useMemo } from "react";
import htmlContent from "./a.html?raw";
import { PrintPage } from "./PrintPage";
import "./preview.css";
import { useInViewport } from "./hooks/useInViewport";

type PrintDocument = {
  id: string;
  html: string;
};

function LazyPrintPage({ html, idx }: { html: string; idx: number }) {
  const { ref, isInViewport } = useInViewport<HTMLDivElement>({
    rootMargin: "1000px",
    once: true,
  });

  return (
    <div ref={ref}>
      {isInViewport ? (
        <PrintPage html={html} idx={idx + 1} />
      ) : (
        <div className="print-page print-page-placeholder">Loading page...</div>
      )}
    </div>
  );
}

export default function PrintInView() {
  const documents = useMemo<PrintDocument[]>(
    () =>
      Array.from({ length: 1000 }, (_, index) => ({
        id: String(index),
        html: htmlContent,
      })),
    []
  );

  return (
    <main className="print-preview-container">
      {documents.map((document, idx) => (
        <LazyPrintPage key={document.id} html={document.html} idx={idx} />
      ))}
    </main>
  );
}
