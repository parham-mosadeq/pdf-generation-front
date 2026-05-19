type PrintPageProps = {
  html: string;
};

export function PrintPage({ html }: PrintPageProps) {
  return (
    <div className="print-page">
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
