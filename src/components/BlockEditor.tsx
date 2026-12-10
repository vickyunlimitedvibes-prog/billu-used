import React, { useCallback } from 'react';
import { Plus, ArrowUp, ArrowDown, Trash2, Edit2 } from 'lucide-react';
import type { DocumentBlock } from '../data/sampleData';
interface Props {
  blocks: DocumentBlock[];
  setBlocks: React.Dispatch<React.SetStateAction<DocumentBlock[]>>;
}

export default function BlockEditor({ blocks, setBlocks }: Props) {
  const addBlock = useCallback((type: DocumentBlock['type']) => {
    const newBlock: DocumentBlock = {
      id: Date.now().toString(),
      type,
      content: type === 'bullets' ? [] : type === 'table' ? [['', '']] : '',
    };
    setBlocks((prev) => [...prev, newBlock]);
  }, []);

  const updateBlock = useCallback((id: string, newContent: any) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, content: newContent } : b))
    );
  }, []);

  const moveBlock = useCallback((index: number, direction: 'up' | 'down') => {
    setBlocks((prev) => {
      const newBlocks = [...prev];
      const targetIdx = direction === 'up' ? index - 1 : index + 1;
      if (targetIdx < 0 || targetIdx >= newBlocks.length) return prev;
      [newBlocks[index], newBlocks[targetIdx]] = [newBlocks[targetIdx], newBlocks[index]];
      return newBlocks;
    });
  }, []);

  const deleteBlock = useCallback((id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const renderEditor = (block: DocumentBlock, idx: number) => {
    const commonControls = (
      <div className="flex space-x-1 mt-2">
        <button
          onClick={() => moveBlock(idx, 'up')}
          className="p-1 rounded hover:bg-[var(--surfaceAlt)] transition"
          title="Move up"
        >
          <ArrowUp size={16} />
        </button>
        <button
          onClick={() => moveBlock(idx, 'down')}
          className="p-1 rounded hover:bg-[var(--surfaceAlt)] transition"
          title="Move down"
        >
          <ArrowDown size={16} />
        </button>
        <button
          onClick={() => deleteBlock(block.id)}
          className="p-1 rounded hover:bg-[var(--surfaceAlt)] transition text-red-600"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>
    );

    switch (block.type) {
      case 'heading':
        return (
          <div key={block.id} className="bg-[var(--surface)] p-4 rounded-[var(--radius)] shadow-sm">
            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Heading</label>
            <input
              type="text"
              value={block.content as string}
              onChange={(e) => updateBlock(block.id, e.target.value)}
              className="w-full border border-[var(--border)] rounded-[var(--radius)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            {commonControls}
          </div>
        );
      case 'paragraph':
        return (
          <div key={block.id} className="bg-[var(--surface)] p-4 rounded-[var(--radius)] shadow-sm">
            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Paragraph</label>
            <textarea
              rows={4}
              value={block.content as string}
              onChange={(e) => updateBlock(block.id, e.target.value)}
              className="w-full border border-[var(--border)] rounded-[var(--radius)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            {commonControls}
          </div>
        );
      case 'bullets':
        return (
          <div key={block.id} className="bg-[var(--surface)] p-4 rounded-[var(--radius)] shadow-sm">
            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Bulleted List (one per line)</label>
            <textarea
              rows={4}
              value={(block.content as string[]).join('\n')}
              onChange={(e) => updateBlock(block.id, e.target.value.split('\n'))}
              className="w-full border border-[var(--border)] rounded-[var(--radius)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            {commonControls}
          </div>
        );
      case 'callout':
        return (
          <div key={block.id} className="bg-[var(--surface)] p-4 rounded-[var(--radius)] shadow-sm border-l-4 border-[var(--accent)]">
            <label className="block text-sm font-medium mb-1 text-[var(--muted)]">Callout</label>
            <textarea
              rows={3}
              value={block.content as string}
              onChange={(e) => updateBlock(block.id, e.target.value)}
              className="w-full border border-[var(--border)] rounded-[var(--radius)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            {commonControls}
          </div>
        );
      case 'table':
        const rows = block.content as string[][];
        const handleCellChange = (rIdx: number, cIdx: number, val: string) => {
          const newRows = rows.map((r, i) =>
            i === rIdx ? r.map((c, j) => (j === cIdx ? val : c)) : r
          );
          updateBlock(block.id, newRows);
        };
        const addRow = () => {
          updateBlock(block.id, [...rows, ['', '']]);
        };
        return (
          <div key={block.id} className="bg-[var(--surface)] p-4 rounded-[var(--radius)] shadow-sm overflow-x-auto">
            <label className="block text-sm font-medium mb-2 text-[var(--muted)]">Table</label>
            <table className="w-full table-auto border-collapse">
              <tbody>
                {rows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-[var(--border)]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-2">
                        <input
                          type="text"
                          value={cell}
                          onChange={(e) => handleCellChange(rIdx, cIdx, e.target.value)}
                          className="w-full border border-[var(--border)] rounded-[var(--radius)] p-1 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={addRow}
              className="mt-2 flex items-center space-x-1 text-[var(--accent)] hover:underline"
            >
              <Plus size={14} />
              <span>Add Row</span>
            </button>
            {commonControls}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => addBlock('heading')}
          className="flex items-center space-x-1 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
        >
          <Plus size={16} />
          <span>Heading</span>
        </button>
        <button
          onClick={() => addBlock('paragraph')}
          className="flex items-center space-x-1 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
        >
          <Plus size={16} />
          <span>Paragraph</span>
        </button>
        <button
          onClick={() => addBlock('bullets')}
          className="flex items-center space-x-1 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
        >
          <Plus size={16} />
          <span>Bullets</span>
        </button>
        <button
          onClick={() => addBlock('callout')}
          className="flex items-center space-x-1 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
        >
          <Plus size={16} />
          <span>Callout</span>
        </button>
        <button
          onClick={() => addBlock('table')}
          className="flex items-center space-x-1 bg-[var(--accent)] text-white px-4 py-2 rounded-[var(--radius)] hover:bg-[var(--accentAlt)] transition"
        >
          <Plus size={16} />
          <span>Table</span>
        </button>
      </div>
      <div className="space-y-4">
        {blocks.map((block, idx) => renderEditor(block, idx))}
      </div>
    </section>
  );
}