import React, { useCallback } from 'react';
import { Printer, Download, FileCode2, FileText } from 'lucide-react';
import type { DocumentMetadata, DocumentBlock } from '../data/sampleData';
interface Props {
  metadata: DocumentMetadata;
  blocks: DocumentBlock[];
}

export default function ExportBar({ metadata, blocks }: Props) {
  const generateHTML = useCallback(() => {
    const style = `
      <style>
        body { font-family: ${metadata.font}, system-ui, -apple-system, sans-serif; margin: ${metadata.margin}; }
        h1 { font-size: 2rem; margin-bottom: 0.5rem; }
        h2 { font-size: 1.5rem; margin-top: 1.5rem; }
        p, li, blockquote { margin-top: 0.5rem; }
        blockquote { border-left: 4px solid ${metadata.accent ?? '#6C5CE7'}; padding-left: 0.5rem; font-style: italic; }
        table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
        td, th { border: 1px solid #ddd; padding: 4px; }
      </style>
    `;
    const body = `
      <h1>${metadata.title}</h1>
      <p>${metadata.author}</p>
      ${blocks
        .map((b) => {
          switch (b.type) {
            case 'heading':
              return `<h2>${b.content}</h2>`;
            case 'paragraph':
              return `<p>${b.content}</p>`;
            case 'bullets':
              return `<ul>${(b.content as string[]).map((li) => `<li>${li}</li>`).join('')}</ul>`;
            case 'callout':
              return `<blockquote>${b.content}</blockquote>`;
            case 'table':
              const rows = b.content as string[][];
              return `<table>${rows
                .map(
                  (row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`
                )
                .join('')}</table>`;
            default:
              return '';
          }
        })
        .join('')}
    `;
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${metadata.title}</title>${style}</head><body>${body}</body></html>`;
  }, [metadata, blocks]);

  const downloadFile = useCallback((content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleDownloadHTML = useCallback(() => {
    const html = generateHTML();
    downloadFile(html, `${metadata.title.replace(/\s+/g, '_')}.html`, 'text/html');
  }, [generateHTML, downloadFile, metadata.title]);

  const handleDownloadTXT = useCallback(() => {
    const txt = `${metadata.title}\n${metadata.author}\n\n${blocks
      .map((b) => {
        switch (b.type) {
          case 'heading':
            return `# ${b.content}`;
          case 'paragraph':
            return b.content as string;
          case 'bullets':
            return (b.content as string[]).map((li) => `- ${li}`).join('\n');
          case 'callout':
            return `> ${b.content}`;
          case 'table':
            const rows = b.content as string[][];
            return rows.map((r) => r.join('\t')).join('\n');
          default:
            return '';
        }
      })
      .join('\n\n')}`;
    downloadFile(txt, `${metadata.title.replace(/\s+/g, '_')}.txt`, 'text/plain');
  }, [blocks, downloadFile, metadata.title]);

  return (
    <section className="flex flex-col sm:flex-row items-center justify-center gap-4 py-6">
      <button
        onClick={handlePrint}
        className="flex items-center space-x-2 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
      >
        <Printer size={18} />
        <span>Print / Save PDF</span>
      </button>
      <button
        onClick={handleDownloadHTML}
        className="flex items-center space-x-2 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
      >
        <FileCode2 size={18} />
        <span>Download HTML</span>
      </button>
      <button
        onClick={handleDownloadTXT}
        className="flex items-center space-x-2 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
      >
        <FileText size={18} />
        <span>Download TXT</span>
      </button>
    </section>
  );
}