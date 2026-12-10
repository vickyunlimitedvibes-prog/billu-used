import React from 'react';
import type { DocumentMetadata, DocumentBlock } from '../data/sampleData';
interface Props {
  metadata: DocumentMetadata;
  blocks: DocumentBlock[];
}

export default function Preview({ metadata, blocks }: Props) {
  const pageWidth = metadata.pageSize === 'A4' ? '210mm' : '216mm';
  const pageHeight = metadata.pageSize === 'A4' ? '297mm' : '279mm';

  const renderBlock = (block: DocumentBlock, idx: number) => {
    switch (block.type) {
      case 'heading':
        return (
          <h2 key={block.id} className="text-2xl font-bold mt-6 mb-2 text-[var(--text)]">
            {block.content as string}
          </h2>
        );
      case 'paragraph':
        return (
          <p key={block.id} className="mt-2 text-[var(--text)] leading-relaxed">
            {block.content as string}
          </p>
        );
      case 'bullets':
        return (
          <ul key={block.id} className="list-disc list-inside mt-2 text-[var(--text)]">
            {(block.content as string[]).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
      case 'callout':
        return (
          <blockquote key={block.id} className="border-l-4 border-[var(--accent)] pl-4 italic my-4 text-[var(--muted)]">
            {block.content as string}
          </blockquote>
        );
      case 'table':
        const rows = block.content as string[][];
        return (
          <table key={block.id} className="w-full border-collapse my-4">
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[var(--border)]">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-2 text-[var(--text)] border-r border-[var(--border)]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
      default:
        return null;
    }
  };

  return (
    <section className="flex justify-center py-8">
      <div
        className="bg-white p-8 rounded-[var(--radius)] shadow-lg"
        style={{
          width: pageWidth,
          minHeight: pageHeight,
          margin: metadata.margin,
          fontFamily: metadata.font,
        }}
      >
        <h1 className="text-3xl font-bold mb-2 text-[var(--text)]" style={{ fontFamily: metadata.font }}>
          {metadata.title}
        </h1>
        <p className="text-sm mb-6 text-[var(--muted)]">{metadata.author}</p>
        {blocks.map((b, i) => renderBlock(b, i))}
      </div>
    </section>
  );
}