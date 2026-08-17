import React, { useState } from 'react';
import { StudentProfile, PlacementDrive, Application } from '../../types';
import { CheckCircle2, XCircle, AlertCircle, Clock, Building2, MapPin, DollarSign, ExternalLink, Sparkles, Send, Award, FileText, ChevronRight } from 'lucide-react';

interface StudentDashboardProps {
  profile: StudentProfile;
  drives: PlacementDrive[];
  applications: Application[];
  onApply: (driveId: string) => Promise<void>;
  onOpenAiScorerWithDrive: (drive: PlacementDrive) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  profile,
  drives,
  applications,
  onApply,
  onOpenAiScorerWithDrive,
}) => {
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'ELIGIBLE' | 'APPLIED'>('ALL');

  const handleApplyClick = async (driveId: string) => {
    setApplyingId(driveId);
    try {
      await onApply(driveId);
    } finally {
      setApplyingId(null);
    }
  };

  const filteredDrives = drives.filter(drive => {
    if (filter === 'ELIGIBLE') return drive.isEligible;
    if (filter === 'APPLIED') return drive.hasApplied;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Student Summary Profile Bento Module */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 text-[#fafafa] shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 rounded-xl bg-[#3f6212] border border-[#65a30d] flex items-center justify-center font-bold text-2xl text-white shadow-md">
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-xl font-bold tracking-tight text-[#fafafa]">{profile.name}</h1>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-[#3f6212]/20 text-[#bef264] border border-[#3f6212]/50">
                  Batch {profile.graduationYear}
                </span>
              </div>
              <p className="text-xs text-[#a1a1aa] mt-1 font-mono">
                {profile.department} • Roll: <span className="text-[#fafafa]">{profile.rollNumber}</span>
              </p>
              
              {/* Skills badges */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {profile.skills.map((skill, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#09090b] text-[#a1a1aa] border border-[#27272a]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Metrics Bento Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-[#09090b] border border-[#27272a] p-3 rounded-xl text-center">
              <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">CGPA</span>
              <p className="text-xl font-extrabold text-[#bef264] font-mono mt-0.5">{profile.cgpa.toFixed(2)}</p>
            </div>
            <div className="bg-[#09090b] border border-[#27272a] p-3 rounded-xl text-center">
              <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">Backlogs</span>
              <p className={`text-xl font-extrabold font-mono mt-0.5 ${profile.activeBacklogs === 0 ? 'text-[#10b981]' : 'text-amber-400'}`}>
                {profile.activeBacklogs}
              </p>
            </div>
            <div className="bg-[#09090b] border border-[#27272a] p-3 rounded-xl text-center col-span-2 sm:col-span-1">
              <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">Applications</span>
              <p className="text-xl font-extrabold text-[#60a5fa] font-mono mt-0.5">{applications.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Application Pipeline Visual Tracker */}
      {applications.length > 0 && (
        <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#27272a] pb-3">
            <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2">
              <Award className="w-4 h-4 text-[#bef264]" />
              <span>Active Application Pipeline Tracker</span>
            </h2>
            <span className="text-[10px] font-mono text-[#71717a] uppercase">State Engine Active</span>
          </div>

          <div className="space-y-3">
            {applications.map((app) => {
              const stages = ['APPLIED', 'SHORTLISTED', 'INTERVIEWING', 'SELECTED'];
              const currentIdx = stages.indexOf(app.status);
              const isRejected = app.status === 'REJECTED';

              return (
                <div key={app.id} className="bg-[#09090b] border border-[#27272a] rounded-xl p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-bold text-[#fafafa] text-sm">{app.companyName} — {app.jobTitle}</h3>
                      <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">CTC: {app.ctcLpa} LPA • Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                    </div>
                    {app.aiMatchScore && (
                      <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-[#3f6212]/20 text-[#bef264] border border-[#3f6212]/50 text-xs font-mono font-semibold self-start sm:self-auto">
                        <Sparkles className="w-3.5 h-3.5 text-[#bef264]" />
                        <span>AI Score: <strong>{app.aiMatchScore}%</strong></span>
                      </div>
                    )}
                  </div>

                  {/* Stage Progress Bar */}
                  <div className="grid grid-cols-4 gap-2 my-3 font-mono text-[10px]">
                    {stages.map((stage, idx) => {
                      const isActive = idx === currentIdx;
                      const isPassed = idx < currentIdx;

                      let statusBg = 'bg-[#18181b] text-[#71717a] border-[#27272a]';
                      if (isPassed) statusBg = 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30';
                      if (isActive) statusBg = isRejected ? 'bg-rose-950/80 text-rose-300 border-rose-500/40' : 'bg-[#3f6212]/40 text-[#bef264] border-[#65a30d] font-bold';

                      return (
                        <div key={stage} className={`p-2 rounded border text-center uppercase tracking-wider transition-all ${statusBg}`}>
                          {stage}
                        </div>
                      );
                    })}
                  </div>

                  {/* Next Round Details */}
                  {app.rounds && app.rounds.length > 0 && (
                    <div className="bg-[#18181b] rounded-lg p-2.5 text-xs text-[#a1a1aa] border border-[#27272a] flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3.5 h-3.5 text-[#bef264]" />
                        <span>
                          <strong className="text-[#fafafa]">Next Round:</strong> {app.rounds[app.rounds.length - 1].type} ({app.rounds[app.rounds.length - 1].venue})
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#09090b] text-[#bef264] border border-[#27272a] font-mono text-[10px] uppercase">
                        {app.rounds[app.rounds.length - 1].status}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Placement Drives Discovery */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#fafafa]">Placement Drives & Corporate Opportunities</h2>
            <p className="text-xs text-[#71717a] font-mono">Automated eligibility filtering using JPA Specifications</p>
          </div>

          {/* Filter Pills */}
          <div className="flex bg-[#18181b] p-1 rounded-xl border border-[#27272a] self-start sm:self-auto font-mono text-xs">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1 rounded-lg transition-all ${filter === 'ALL' ? 'bg-[#3f6212] text-white font-bold' : 'text-[#a1a1aa] hover:text-[#fafafa]'}`}
            >
              All Drives ({drives.length})
            </button>
            <button
              onClick={() => setFilter('ELIGIBLE')}
              className={`px-3 py-1 rounded-lg transition-all ${filter === 'ELIGIBLE' ? 'bg-[#3f6212] text-white font-bold' : 'text-[#a1a1aa] hover:text-[#fafafa]'}`}
            >
              Eligible Only
            </button>
            <button
              onClick={() => setFilter('APPLIED')}
              className={`px-3 py-1 rounded-lg transition-all ${filter === 'APPLIED' ? 'bg-[#3f6212] text-white font-bold' : 'text-[#a1a1aa] hover:text-[#fafafa]'}`}
            >
              Applied
            </button>
          </div>
        </div>

        {/* Drives Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDrives.map((drive) => (
            <div
              key={drive.id}
              className="bg-[#18181b] rounded-2xl border border-[#27272a] hover:border-[#3f3f46] transition-all p-5 flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={drive.logo}
                      alt={drive.companyName}
                      className="w-12 h-12 rounded-xl object-cover border border-[#27272a]"
                    />
                    <div>
                      <h3 className="font-bold text-[#fafafa] text-base">{drive.jobTitle}</h3>
                      <p className="text-xs font-semibold text-[#bef264] flex items-center space-x-1 mt-0.5">
                        <Building2 className="w-3.5 h-3.5 inline mr-1" />
                        {drive.companyName}
                      </p>
                    </div>
                  </div>

                  {/* Eligibility Status Chip */}
                  <div>
                    {drive.hasApplied ? (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-[#60a5fa]/10 text-[#60a5fa] border border-[#60a5fa]/30">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Applied</span>
                      </span>
                    ) : drive.isEligible ? (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Eligible</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-rose-950 text-rose-400 border border-rose-800/40">
                        <XCircle className="w-3 h-3" />
                        <span>Ineligible</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-[#a1a1aa] line-clamp-2 mb-4 leading-relaxed whitespace-pre-line">
                  {drive.jobDescription}
                </p>

                {/* Key Attributes Bento Inner Block */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#09090b] p-3 rounded-xl border border-[#27272a] mb-4">
                  <div className="flex items-center space-x-1.5 text-[#a1a1aa]">
                    <DollarSign className="w-3.5 h-3.5 text-[#10b981]" />
                    <span>CTC: <strong className="text-[#fafafa]">{drive.ctcLpa} LPA</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[#a1a1aa]">
                    <MapPin className="w-3.5 h-3.5 text-[#60a5fa]" />
                    <span className="truncate">{drive.location}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[#a1a1aa]">
                    <Award className="w-3.5 h-3.5 text-[#bef264]" />
                    <span>Min CGPA: <strong className="text-[#fafafa]">{drive.minCgpa}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[#a1a1aa]">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                    <span>Max Backlogs: <strong className="text-[#fafafa]">{drive.maxBacklogs}</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-[#27272a] gap-2">
                <button
                  onClick={() => onOpenAiScorerWithDrive(drive)}
                  className="flex items-center space-x-1 text-xs text-[#bef264] hover:text-white bg-[#3f6212]/20 hover:bg-[#3f6212]/40 px-3 py-1.5 rounded-lg border border-[#3f6212]/50 transition-all font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#bef264]" />
                  <span>AI Match Preview</span>
                </button>

                {drive.hasApplied ? (
                  <span className="text-xs font-mono text-[#71717a] px-3 py-1.5 bg-[#09090b] rounded-lg border border-[#27272a]">
                    Application Pending
                  </span>
                ) : drive.isEligible ? (
                  <button
                    onClick={() => handleApplyClick(drive.id)}
                    disabled={applyingId === drive.id}
                    className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold text-xs shadow-md shadow-[#65a30d]/20 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-zinc-950" />
                    <span>{applyingId === drive.id ? 'Applying...' : '1-Click Apply'}</span>
                  </button>
                ) : (
                  <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-3 py-1.5 rounded-lg border border-rose-800/40">
                    Criteria Not Met
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
