export interface DocumentMetadata {
  title: string;
  author: string;
  pageSize: 'A4' | 'Letter';
  margin: string; // CSS margin value e.g. '1in'
  font: string;
}

export interface DocumentBlock {
  id: string;
  type: 'heading' | 'paragraph' | 'bullets' | 'table' | 'callout';
  content: string | string[] | string[][]; // string for simple blocks, array for bullets, matrix for tables
}

export const INITIAL_METADATA: DocumentMetadata = {
  title: 'Sample PDF Document',
  author: 'John Doe',
  pageSize: 'A4',
  margin: '1in',
  font: 'Inter',
};

export const INITIAL_BLOCKS: DocumentBlock[] = [
  { id: 'b1', type: 'heading', content: 'Introduction' },
  { id: 'b2', type: 'paragraph', content: 'This is a sample paragraph for the PDF document created with Billu Used.' },
  { id: 'b3', type: 'bullets', content: ['First bullet', 'Second bullet', 'Third bullet'] },
  { id: 'b4', type: 'callout', content: 'Important note: This is a callout block.' },
];