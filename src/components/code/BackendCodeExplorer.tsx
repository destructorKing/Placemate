import React, { useState, useEffect } from 'react';
import { BackendCodeFile } from '../../types';
import { FileCode, Folder, Copy, Check, Download, X, Layers, Code } from 'lucide-react';

interface BackendCodeExplorerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BackendCodeExplorer: React.FC<BackendCodeExplorerProps> = ({ isOpen, onClose }) => {
  const [files, setFiles] = useState<BackendCodeFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<BackendCodeFile | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch('/api/backend-files')
        .then((res) => res.json())
        .then((data) => {
          if (data.files && data.files.length > 0) {
            setFiles(data.files);
            setSelectedFile(data.files[0]);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (selectedFile) {
      navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadSingle = () => {
    if (selectedFile) {
      const blob = new Blob([selectedFile.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = selectedFile.name;
      a.click();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b]/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#18181b] border border-[#27272a] rounded-2xl max-w-5xl w-full h-[85vh] flex flex-col text-[#fafafa] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#27272a] flex items-center justify-between bg-[#18181b]">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#3f6212]/20 text-[#bef264] border border-[#3f6212]/50 rounded-xl">
              <FileCode className="w-5 h-5 text-[#bef264]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#fafafa]">Spring Boot 3 Java 17 Architecture & Code Repository</h2>
              <p className="text-xs text-[#a1a1aa] font-mono">Package-by-Feature (`com.portal.placement`), JPA Specs, Security 6, MySQL DDL & Docker Compose</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 font-mono text-xs">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#09090b] hover:bg-[#27272a] text-[#fafafa] border border-[#27272a] transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#bef264]" /> : <Copy className="w-3.5 h-3.5 text-[#a1a1aa]" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownloadSingle}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-zinc-950" />
              <span>Download File</span>
            </button>

            <button onClick={onClose} className="p-2 rounded-lg text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a] cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* File Tree Sidebar */}
          <div className="w-72 bg-[#09090b] border-r border-[#27272a] p-3 overflow-y-auto space-y-1">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#71717a] px-2 py-1 flex items-center space-x-1">
              <Folder className="w-3 h-3 text-[#bef264]" />
              <span>Java 17 Source Files</span>
            </div>

            {loading ? (
              <div className="text-xs text-[#71717a] p-3 font-mono">Loading backend files...</div>
            ) : (
              files.map((file) => (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center space-x-2 cursor-pointer ${
                    selectedFile?.path === file.path
                      ? 'bg-[#3f6212]/30 text-[#bef264] border border-[#65a30d] font-semibold'
                      : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'
                  }`}
                >
                  <Code className="w-3.5 h-3.5 shrink-0 text-[#71717a]" />
                  <span className="truncate">{file.path}</span>
                </button>
              ))
            )}
          </div>

          {/* Code Viewer Panel */}
          <div className="flex-1 bg-[#09090b]/80 p-4 overflow-auto font-mono text-xs text-[#fafafa]">
            {selectedFile ? (
              <div>
                <div className="flex items-center justify-between border-b border-[#27272a] pb-2 mb-3 text-[11px] text-[#a1a1aa]">
                  <span>FilePath: <strong className="text-[#bef264]">{selectedFile.path}</strong></span>
                  <span className="px-2 py-0.5 rounded bg-[#18181b] text-[#a1a1aa] border border-[#27272a] text-[10px] uppercase font-semibold">
                    {selectedFile.category}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap leading-relaxed text-[#a1a1aa]">
                  {selectedFile.content}
                </pre>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-[#71717a] font-mono">Select a file from the repository list.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
