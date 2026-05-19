type PrintPageProps = {
  html: string;
  idx: number;
};

export function PrintPage({ idx, html }: PrintPageProps) {
  return (
    <div className="print-page">
      {idx}
      <div dangerouslySetInnerHTML={{ __html: html + `\n ${idx}` }} />
    </div>
  );
}
