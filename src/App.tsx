import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import MetadataToolbar from './components/MetadataToolbar';
import BlockEditor from './components/BlockEditor';
import Preview from './components/Preview';
import ExportBar from './components/ExportBar';
import { INITIAL_METADATA, INITIAL_BLOCKS, DocumentMetadata, DocumentBlock } from './data/sampleData';
const STORAGE_KEY = 'billu_used_doc';

function loadFromStorage(): { metadata: DocumentMetadata; blocks: DocumentBlock[] } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('localStorage read error', e);
  }
  return null;
}

function saveToStorage(data: { metadata: DocumentMetadata; blocks: DocumentBlock[] }) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('localStorage write error', e);
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'metadata' | 'editor' | 'preview' | 'export'>('metadata');
  const [metadata, setMetadata] = useState<DocumentMetadata>(INITIAL_METADATA);
  const [blocks, setBlocks] = useState<DocumentBlock[]>(INITIAL_BLOCKS);

  // Load persisted state on mount
  useEffect(() => {
    const persisted = loadFromStorage();
    if (persisted) {
      setMetadata(persisted.metadata);
      setBlocks(persisted.blocks);
    }
  }, []);

  // Persist on any change
  useEffect(() => {
    saveToStorage({ metadata, blocks });
  }, [metadata, blocks]);

  const renderActiveView = useCallback(() => {
    switch (activeTab) {
      case 'metadata':
        return <MetadataToolbar metadata={metadata} setMetadata={setMetadata} />;
      case 'editor':
        return <BlockEditor blocks={blocks} setBlocks={setBlocks} />;
      case 'preview':
        return <Preview metadata={metadata} blocks={blocks} />;
      case 'export':
        return <ExportBar metadata={metadata} blocks={blocks} />;
      default:
        return null;
    }
  }, [activeTab, metadata, blocks]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {renderActiveView()}
      </main>
    </div>
  );
}