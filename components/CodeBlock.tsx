import React from 'react';

interface CodeBlockProps {
  code: string;
  label?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, label }) => {
  return (
    <div className="relative group">
      {label && (
        <div className="absolute -top-3 left-4 bg-brand-purple text-xs font-bold px-2 py-1 rounded uppercase tracking-wider text-white shadow-md">
          {label}
        </div>
      )}
      <pre className="bg-slate-950 text-slate-300 p-6 rounded-xl border border-slate-800 font-mono text-sm overflow-x-auto shadow-2xl">
        <code>{code}</code>
      </pre>
    </div>
  );
};