// app/components/PDFViewerClient.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/features/ticket/components/spinner";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

type PDFViewerClientProps = {
  url: string;
  ErrorLoadingPDF: string;
  FailLoadPdf: string;
  Previous: string;
  Next: string;
  PageFirst: string;
  PageSecond: string;
};

export const PDFViewerClient = ({
  url,
  ErrorLoadingPDF,
  FailLoadPdf,
  Previous,
  Next,
  PageFirst,
  PageSecond,
}: PDFViewerClientProps) => {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState(1);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [pageWidth, setPageWidth] = useState(800);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);

    pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

    let objectUrl: string | null = null;

    const loadPDF = async () => {
      try {
        const response = await fetch(url);
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        setFileUrl(objectUrl);
      } catch (error) {
        console.error(ErrorLoadingPDF, error);
      }
    };

    loadPDF();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [url]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        // Пакідаем больш месца для padding
        const newWidth = Math.min(Math.max(containerWidth - 60, 300), 800);
        setPageWidth(newWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const file = useMemo(() => fileUrl, [fileUrl]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  if (!isClient || !fileUrl) {
    return <Spinner size="medium" />;
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={containerRef}
        className="border rounded-lg overflow-auto h-[600px] w-full bg-gray-50"
      >
        {/* Дадаем padding зверху і знізу для прадухілення абрэзкі */}
        <div className="flex items-center justify-center min-h-full py-8 px-4">
          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={<Spinner size="medium" />}
            error={
              <div className="text-center p-12 text-red-500">{FailLoadPdf}</div>
            }
          >
            <Page
              pageNumber={pageNumber}
              className="shadow-lg"
              width={pageWidth}
              loading={<Spinner size="small" />}
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        </div>
      </div>

      {numPages && numPages > 1 && (
        <div className="flex gap-4 items-center">
          <Button
            size="icon-sm"
            variant="secondary"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((p) => p - 1)}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm">
            {PageFirst} {pageNumber} {PageSecond} {numPages}
          </span>
          <Button
            size="icon-sm"
            variant="secondary"
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber((p) => p + 1)}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};
