import { useInViewport } from "./hooks/useInViewport";
import { PrintPage } from "./PrintPage";

export function LazyPrintPage({
  html,
  idx,
  forceRender,
}: {
  html: string;
  idx: number;
  forceRender: boolean;
}) {
  const { ref, isInViewport } = useInViewport<HTMLDivElement>({
    rootMargin: "1000px",
    once: true,
  });

  const shouldRender = forceRender || isInViewport;

  return (
    <div ref={ref}>
      {shouldRender ? (
        <PrintPage html={html} idx={idx} />
      ) : (
        <div className="print-page print-page-placeholder">Loading page...</div>
      )}
    </div>
  );
}
