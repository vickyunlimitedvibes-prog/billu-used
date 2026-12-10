import React, { useCallback } from 'react';
import { Settings } from 'lucide-react';
import type { DocumentMetadata } from '../data/sampleData';
interface Props {
  metadata: DocumentMetadata;
  setMetadata: React.Dispatch<React.SetStateAction<DocumentMetadata>>;
}

export default function MetadataToolbar({ metadata, setMetadata }: Props) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setMetadata((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  return (
    <section className="bg-[var(--surface)] rounded-[var(--radius)] p-6 shadow-sm mb-6">
      <h2 className="flex items-center text-xl font-semibold mb-4 text-[var(--text)]">
        <Settings size={20} className="mr-2" /> Document Settings
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--muted)]" htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={metadata.title}
            onChange={handleChange}
            className="w-full rounded-[var(--radius)] border border-[var(--border)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--muted)]" htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            type="text"
            value={metadata.author}
            onChange={handleChange}
            className="w-full rounded-[var(--radius)] border border-[var(--border)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--muted)]" htmlFor="pageSize">Page Size</label>
          <select
            id="pageSize"
            name="pageSize"
            value={metadata.pageSize}
            onChange={handleChange}
            className="w-full rounded-[var(--radius)] border border-[var(--border)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <option value="A4">A4</option>
            <option value="Letter">Letter</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--muted)]" htmlFor="margin">Margin</label>
          <input
            id="margin"
            name="margin"
            type="text"
            placeholder="e.g. 1in"
            value={metadata.margin}
            onChange={handleChange}
            className="w-full rounded-[var(--radius)] border border-[var(--border)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--muted)]" htmlFor="font">Font</label>
          <select
            id="font"
            name="font"
            value={metadata.font}
            onChange={handleChange}
            className="w-full rounded-[var(--radius)] border border-[var(--border)] p-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <option value="Inter">Inter</option>
            <option value="Georgia">Georgia</option>
            <option value="Helvetica">Helvetica</option>
          </select>
        </div>
      </div>
    </section>
  );
}