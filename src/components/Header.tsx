import React from 'react';
import { Layout, FileText, Printer, Download } from 'lucide-react';
interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const tabs = [
    { id: 'metadata', label: 'Metadata', icon: Layout },
    { id: 'editor', label: 'Editor', icon: FileText },
    { id: 'preview', label: 'Preview', icon: Printer },
    { id: 'export', label: 'Export', icon: Download },
  ];

  return (
    <nav className="sticky top-0 z-10 bg-[var(--bg)] border-b border-[var(--border)] shadow-sm">
      <ul className="flex max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <li key={tab.id} className="mr-2">
              <button
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1 px-4 py-2 rounded-t-lg transition-all duration-200 ${isActive ? 'bg-[var(--surface)] text-[var(--accent)] border-b-2 border-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--accent)]'}
                `}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}