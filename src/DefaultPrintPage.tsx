import HTML from "./a.html?raw";
export default function DefaultPrintPage() {
  const copies = Array(1000).fill(HTML);
  return (
    <div>
      <div className="print-page">
        <div dangerouslySetInnerHTML={{ __html: copies }} />
      </div>
    </div>
  );
}
