'use client';
import Link from 'next/link';

// Component to dynamically render the array of content blocks
const ContentRenderer = ({ data }) => {
  return (
    <div className="space-y-6 text-ink">
      {data.map((block, index) => {
        switch (block.type) {
          case 'header':
            const HeaderTag = `h${block.level}`;
            return (
              <HeaderTag
                key={index}
                className={`font-display font-bold ${block.level === 1 ? 'text-[2.2rem] mb-6 mt-8 border-b border-border pb-2' :
                    block.level === 2 ? 'text-[1.8rem] mb-4 mt-8' :
                      'text-[1.4rem] mb-3 mt-6'
                  } ${block.className || ''}`}
              >
                {block.content}
              </HeaderTag>
            );

          case 'paragraph':
            return (
              <p key={index} className={`text-[1.05rem] leading-[1.7] text-ink-muted mb-4 ${block.className || ''}`}>
                {block.content}
              </p>
            );

          case 'image':
            return (
              <div key={index} className={`my-6 flex justify-center ${block.className || ''}`}>
                {/* Using standard img here since the user supplied external wiki links, Next Image requires domain config */}
                <img src={block.src} alt={block.alt} width={block.width} className="rounded-[8px] shadow-md max-w-full" />
              </div>
            );

          case 'list':
            const ListTag = block.style === 'ordered' ? 'ol' : 'ul';
            return (
              <ListTag key={index} className={`pl-6 mb-6 space-y-2 text-[1.05rem] text-ink-muted ${block.style === 'ordered' ? 'list-decimal' : 'list-disc'} ${block.className || ''}`}>
                {block.items.map((item, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                ))}
              </ListTag>
            );

          case 'table':
            return (
              <div key={index} className={`overflow-x-auto mb-8 rounded-[8px] border border-border ${block.className || ''}`}>
                <table className="w-full text-left border-collapse text-[0.95rem]">
                  <thead className="bg-surface-2 text-ink">
                    <tr>
                      {block.headers.map((header, i) => (
                        <th key={i} className="px-4 py-3 font-semibold border-b border-border">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, i) => (
                      <tr key={i} className="border-b border-border last:border-b-0 hover:bg-surface-2/50">
                        {row.map((cell, j) => (
                          <td key={j} className="px-4 py-3 text-ink-muted">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'code':
            return (
              <div key={index} className={`mb-8 rounded-[8px] overflow-hidden bg-[#1a202c] ${block.className || ''}`}>
                <div className="bg-[#2d3748] px-4 py-2 text-xs font-mono text-gray-300 flex justify-between">
                  <span>{block.language || 'text'}</span>
                </div>
                <pre className="p-4 overflow-x-auto">
                  <code className="text-[0.9rem] font-mono text-gray-100">{block.content}</code>
                </pre>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};

export default function TechnologyContent({ technology, contentData }) {
  return (
    <div className="flex-1 bg-bg min-h-[calc(100vh-64px)]">
      <div className="w-full max-w-[1100px] p-6 md:p-10">

        {/* Breadcrumbs */}
        <div className="text-[0.8rem] text-gray-500 font-medium mb-10 flex items-center gap-2">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <span>/</span>
          <Link href="/technologies" className="hover:text-ink transition-colors">Technologies</Link>
          <span>/</span>
          <span className="text-ink font-semibold">{technology.name}</span>
        </div>

        {/* Header Title Section */}
        <div className="flex items-center gap-6 mb-16 bg-white p-6 rounded-[16px] shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-[12px] border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-inner">
            <span className="text-[3rem] drop-shadow-sm">{technology.icon}</span>
          </div>
          <div>
            <h1 className="text-[2.5rem] font-bold text-ink font-display tracking-tight leading-none mb-4">
              {technology.name}
            </h1>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
              <span className="whitespace-nowrap text-[0.65rem] font-bold text-ink-muted bg-bg px-3 py-1 rounded-full uppercase tracking-wider border border-border">
                Difficulty: {contentData?.badge || technology.badge || 'Easy'}
              </span>
              <span className="whitespace-nowrap text-[0.65rem] font-bold text-ink-muted bg-bg px-3 py-1 rounded-full uppercase tracking-wider border border-border">
                Approx Time: {contentData?.time || technology.time || '30 Minutes'}
              </span>
            </div>
          </div>
        </div>

        {/* Overview Section */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1.5 h-8 bg-[#10b981] rounded-full"></div>
            <h2 className="text-[1.8rem] font-bold text-ink font-display">
              Overview
            </h2>
          </div>

          {contentData && contentData.content ? (
            <div className="mt-4">
              <ContentRenderer data={contentData.content} />
            </div>
          ) : (
            <div className="bg-white rounded-[16px] p-12 text-center border border-gray-100 shadow-sm relative overflow-hidden min-h-[300px] flex flex-col items-center justify-center">
              {/* Subtle background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#10b981]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-50 rounded-full mb-6 border border-gray-100 shadow-inner">
                  <span className="text-[2.5rem]">🚀</span>
                </div>
                <h3 className="text-[2rem] font-bold text-ink font-display mb-3">
                  Content will be coming soon.
                </h3>
                <p className="text-gray-500 max-w-[400px] mx-auto text-[1.1rem]">
                  We are actively working on building the {technology.name} curriculum. Stay tuned for highly detailed lessons and interactive modules.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
