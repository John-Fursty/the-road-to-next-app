"use client";

import dynamic from "next/dynamic";

const PDFViewerClient = dynamic(
  () =>
    import("./attachment-pdf-viewer-client").then((mod) => mod.PDFViewerClient),
  {
    ssr: false,
    loading: () => (
      <div className="flex justify-center items-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-grey-900" />
      </div>
    ),
  },
);

type PDFViewerProps = {
  url: string;
  ErrorLoadingPDF: string;
  FailLoadPdf: string;
  Previous: string;
  Next: string;
  PageFirst: string;
  PageSecond: string;
};

export const PDFViewer = ({
  url,
  ErrorLoadingPDF,
  FailLoadPdf,
  Previous,
  Next,
  PageFirst,
  PageSecond,
}: PDFViewerProps) => {
  return (
    <PDFViewerClient
      url={url}
      ErrorLoadingPDF={ErrorLoadingPDF}
      FailLoadPdf={FailLoadPdf}
      Previous={Previous}
      Next={Next}
      PageFirst={PageFirst}
      PageSecond={PageSecond}
    />
  );
};
