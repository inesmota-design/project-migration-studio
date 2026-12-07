import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

type PortfolioPdfViewerProps = {
  file: string;
  language: "PT" | "EN";
};

export default function PortfolioPdfViewer({ file, language }: PortfolioPdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState(720);
  const [pageCount, setPageCount] = useState(0);
  const isEnglish = language === "EN";

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateWidth = () => {
      const width = container.clientWidth;
      if (width > 0) setPageWidth(Math.max(260, Math.min(width - 32, 960)));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-pdf-viewer" ref={containerRef}>
      <Document
        file={file}
        className="portfolio-pdf-document"
        externalLinkTarget={window.matchMedia("(max-width: 760px)").matches ? "_self" : "_blank"}
        externalLinkRel="noreferrer"
        loading={<p className="portfolio-pdf-status" role="status">{isEnglish ? "Loading portfolio…" : "A carregar portfólio…"}</p>}
        error={
          <div className="portfolio-pdf-status" role="alert">
            <p>{isEnglish ? "The preview could not be loaded." : "Não foi possível carregar a pré-visualização."}</p>
            <a href={file} target="_blank" rel="noreferrer">
              {isEnglish ? "Open the PDF directly" : "Abrir o PDF diretamente"}
            </a>
          </div>
        }
        onLoadSuccess={({ numPages }) => setPageCount(numPages)}
        onItemClick={({ pageNumber }) => {
          containerRef.current
            ?.querySelector(`[data-page-number="${pageNumber}"]`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        {Array.from({ length: pageCount }, (_, index) => (
          <div className="portfolio-pdf-page" data-page-number={index + 1} key={index + 1}>
            <Page
              pageNumber={index + 1}
              width={pageWidth}
              renderAnnotationLayer
              renderTextLayer={false}
              loading={<span className="portfolio-pdf-page-loading" aria-hidden="true" />}
              aria-label={isEnglish ? `Portfolio page ${index + 1}` : `Página ${index + 1} do portfólio`}
            />
          </div>
        ))}
      </Document>
    </div>
  );
}
