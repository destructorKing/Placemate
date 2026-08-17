import React, { useState, useEffect } from 'react';
import { PlacementDrive, AiAnalysisResult } from '../../types';
import { Sparkles, X, CheckCircle2, AlertCircle, FileText, ArrowRight, Loader2, Award, Zap } from 'lucide-react';

interface ResumeScorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  drives: PlacementDrive[];
  defaultDrive?: PlacementDrive | null;
  defaultResumeText?: string;
}

export const ResumeScorerModal: React.FC<ResumeScorerModalProps> = ({
  isOpen,
  onClose,
  drives,
  defaultDrive,
  defaultResumeText
}) => {
  const [selectedDriveId, setSelectedDriveId] = useState<string>(defaultDrive?.id || (drives[0]?.id || 'custom'));
  const [customJd, setCustomJd] = useState('');
  const [resumeText, setResumeText] = useState(defaultResumeText || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (defaultDrive) {
      setSelectedDriveId(defaultDrive.id);
    }
  }, [defaultDrive]);

  useEffect(() => {
    if (defaultResumeText) {
      setResumeText(defaultResumeText);
    }
  }, [defaultResumeText]);

  if (!isOpen) return null;

  const currentDrive = drives.find(d => d.id === selectedDriveId);
  const activeJd = selectedDriveId === 'custom' ? customJd : currentDrive?.jobDescription || '';

  const handleAnalyze = async () => {
    if (!activeJd) {
      setError('Please select a placement drive or enter a Job Description.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/ai/score-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          jobDescription: activeJd,
          jobTitle: currentDrive?.jobTitle || 'Software Engineer',
          companyName: currentDrive?.companyName || 'Corporate Partner'
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'AI analysis failed');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to communicate with AI vector scoring service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#18181b] border border-[#27272a] rounded-2xl max-w-2xl w-full p-6 text-[#fafafa] shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-5">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#27272a] pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-[#65a30d] text-zinc-950 font-bold shadow-lg">
              <Sparkles className="w-5 h-5 text-zinc-950 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#fafafa]">AI Resume & Vector Similarity Matcher</h2>
              <p className="text-xs text-[#a1a1aa] font-mono">Powered by Gemini 3.6 Flash & ATS Semantic Analysis</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Controls */}
        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Target Placement Drive / Job Position</label>
            <select
              value={selectedDriveId}
              onChange={(e) => setSelectedDriveId(e.target.value)}
              className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
            >
              {drives.map(drive => (
                <option key={drive.id} value={drive.id} className="bg-[#18181b]">
                  {drive.companyName} — {drive.jobTitle} ({drive.ctcLpa} LPA)
                </option>
              ))}
              <option value="custom" className="bg-[#18181b]">Custom Job Description...</option>
            </select>
          </div>

          {selectedDriveId === 'custom' && (
            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Custom Job Description</label>
              <textarea
                rows={3}
                placeholder="Paste key responsibilities and required technical skills..."
                value={customJd}
                onChange={(e) => setCustomJd(e.target.value)}
                className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
              />
            </div>
          )}

          <div>
            <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Candidate Resume Text / Plain Text</label>
            <textarea
              rows={5}
              placeholder="Paste candidate resume text or project bullet points..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl font-mono text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
            />
          </div>

          {error && (
            <div className="p-3 bg-rose-950/80 border border-rose-500/40 text-rose-300 rounded-xl flex items-center space-x-2 font-mono">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer font-sans"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
                <span className="font-mono">Running Gemini AI Vector Similarity Analysis...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 fill-zinc-950 text-zinc-950" />
                <span>Calculate Match Score & ATS Feedback</span>
              </>
            )}
          </button>
        </div>

        {/* Results View */}
        {result && (
          <div className="p-5 bg-[#09090b] rounded-2xl border border-[#27272a] space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-[#27272a] pb-3">
              <div>
                <span className="text-xs text-[#a1a1aa] font-mono">Calculated ATS Match Score</span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-3xl font-black text-[#bef264] font-mono">{result.matchScore}%</span>
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                    result.verdict === 'STRONG_MATCH' ? 'bg-[#3f6212]/30 text-[#bef264] border-[#65a30d]' :
                    result.verdict === 'MODERATE_MATCH' ? 'bg-amber-950/40 text-amber-400 border-amber-500/40' :
                    'bg-rose-950 text-rose-400 border-rose-500/40'
                  }`}>
                    {result.verdict.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Key Highlights */}
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#bef264] mb-2">Key Strength Highlights</h4>
              <ul className="space-y-1.5 text-xs text-[#a1a1aa]">
                {result.keyHighlights.map((hl, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#bef264] mt-0.5 shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skill Matches & Missing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#18181b] rounded-xl border border-[#27272a]">
                <span className="font-mono text-[10px] uppercase font-bold text-[#bef264] block mb-1.5">Matched Skills</span>
                <div className="flex flex-wrap gap-1 font-mono">
                  {result.matchedSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-[#3f6212]/20 text-[#bef264] border border-[#3f6212]/50 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#18181b] rounded-xl border border-[#27272a]">
                <span className="font-mono text-[10px] uppercase font-bold text-amber-400 block mb-1.5">Missing Keywords</span>
                <div className="flex flex-wrap gap-1 font-mono">
                  {result.missingKeywords.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-500/30 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#a1a1aa] mb-2">Resume Optimization Recommendations</h4>
              <ul className="space-y-1 text-xs text-[#a1a1aa] list-disc list-inside">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="leading-relaxed">{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
