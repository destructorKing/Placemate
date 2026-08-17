import React, { useState } from 'react';
import { PlacementDrive, Application } from '../../types';
import { PlusCircle, Filter, Search, CheckCircle2, XCircle, Sparkles, Building2, User, Award, DollarSign, Calendar, MessageSquare, ArrowRight } from 'lucide-react';

interface CompanyDashboardProps {
  drives: PlacementDrive[];
  applications: Application[];
  onCreateDrive: (driveData: Partial<PlacementDrive>) => Promise<void>;
  onUpdateAppStatus: (appId: string, status: string, roundFeedback?: string) => Promise<void>;
}

export const CompanyDashboard: React.FC<CompanyDashboardProps> = ({
  drives,
  applications,
  onCreateDrive,
  onUpdateAppStatus,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedDriveId, setSelectedDriveId] = useState<string>('ALL');
  const [minCgpaFilter, setMinCgpaFilter] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');

  // New Drive Form State
  const [formData, setFormData] = useState({
    jobTitle: '',
    companyName: 'Google Recruiting',
    ctcLpa: '28.0',
    location: 'Bangalore / Remote',
    minCgpa: '7.5',
    maxBacklogs: '0',
    allowedDepartments: 'Computer Science, Information Tech',
    jobDescription: ''
  });

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onCreateDrive({
      jobTitle: formData.jobTitle,
      companyName: formData.companyName,
      ctcLpa: parseFloat(formData.ctcLpa),
      location: formData.location,
      minCgpa: parseFloat(formData.minCgpa),
      maxBacklogs: parseInt(formData.maxBacklogs),
      allowedDepartments: formData.allowedDepartments.split(',').map(s => s.trim()),
      jobDescription: formData.jobDescription,
      deadline: new Date(Date.now() + 14 * 86400000).toISOString(),
      status: 'ACTIVE'
    });
    setShowCreateModal(false);
  };

  const filteredApps = applications.filter(app => {
    if (selectedDriveId !== 'ALL' && app.driveId !== selectedDriveId) return false;
    if (app.studentCgpa < minCgpaFilter) return false;
    if (searchQuery && !app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) && !app.studentRoll.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#18181b] border border-[#27272a] p-6 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-[#bef264]" />
            <h1 className="text-xl font-bold text-[#fafafa]">Recruiter Portal & Placement Drive Management</h1>
          </div>
          <p className="text-xs text-[#a1a1aa] font-mono mt-1">Post new placement drives, evaluate applicants with AI match scores, and schedule interview rounds.</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 text-xs font-bold rounded-xl shadow-lg shadow-[#65a30d]/20 transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-zinc-950" />
          <span>Post New Drive</span>
        </button>
      </div>

      {/* Recruiter Active Drives Overview Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {drives.map((drive) => (
          <div
            key={drive.id}
            onClick={() => setSelectedDriveId(selectedDriveId === drive.id ? 'ALL' : drive.id)}
            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
              selectedDriveId === drive.id
                ? 'bg-[#3f6212]/30 border-[#65a30d] text-[#fafafa]'
                : 'bg-[#18181b] border-[#27272a] text-[#a1a1aa] hover:border-[#3f3f46]'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-sm text-[#fafafa]">{drive.jobTitle}</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30">
                {drive.status}
              </span>
            </div>
            <p className="text-xs text-[#a1a1aa] mb-3">{drive.companyName} • {drive.ctcLpa} LPA</p>
            <div className="flex justify-between items-center text-xs font-mono border-t border-[#27272a] pt-2 text-[#71717a]">
              <span>Applicants: <strong className="text-[#bef264]">{drive.appliedCount}</strong></span>
              <span>Min CGPA: <strong className="text-[#fafafa]">{drive.minCgpa}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* Applicant Reviewer & Candidate Pipeline */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27272a] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#fafafa]">Candidate Applicant Reviewer</h2>
            <p className="text-xs text-[#a1a1aa] font-mono">Review candidate CGPA, active backlogs, and AI Vector Match Scores</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#71717a]" />
              <input
                type="text"
                placeholder="Search candidate or roll..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-[#09090b] border border-[#27272a] rounded-lg text-xs text-[#fafafa] placeholder-[#71717a] focus:outline-none focus:border-[#65a30d] font-mono"
              />
            </div>

            <div className="flex items-center space-x-1.5 bg-[#09090b] px-3 py-1.5 rounded-lg border border-[#27272a] text-xs text-[#a1a1aa] font-mono">
              <Filter className="w-3.5 h-3.5 text-[#71717a]" />
              <span>Min CGPA:</span>
              <select
                value={minCgpaFilter}
                onChange={(e) => setMinCgpaFilter(parseFloat(e.target.value))}
                className="bg-transparent text-[#bef264] font-bold focus:outline-none cursor-pointer"
              >
                <option value={0} className="bg-[#18181b] text-[#fafafa]">All CGPA</option>
                <option value={7.0} className="bg-[#18181b] text-[#fafafa]">≥ 7.0</option>
                <option value={8.0} className="bg-[#18181b] text-[#fafafa]">≥ 8.0</option>
                <option value={8.5} className="bg-[#18181b] text-[#fafafa]">≥ 8.5</option>
              </select>
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApps.length === 0 ? (
            <div className="text-center py-8 text-[#71717a] text-xs font-mono">No applicant profiles match the selected filters.</div>
          ) : (
            filteredApps.map((app) => (
              <div key={app.id} className="bg-[#09090b] border border-[#27272a] rounded-xl p-5 hover:border-[#3f3f46] transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#3f6212] border border-[#65a30d] flex items-center justify-center text-white font-bold text-sm">
                      {app.studentName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-[#fafafa] text-sm">{app.studentName}</h3>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#18181b] text-[#a1a1aa] border border-[#27272a]">
                          {app.studentRoll}
                        </span>
                      </div>
                      <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">{app.department} • CGPA: <strong className="text-[#bef264]">{app.studentCgpa.toFixed(2)}</strong> • Backlogs: <strong className={app.studentBacklogs === 0 ? 'text-[#10b981]' : 'text-amber-400'}>{app.studentBacklogs}</strong></p>
                    </div>
                  </div>

                  {/* AI Match Score Badge */}
                  <div className="flex items-center space-x-3 font-mono">
                    {app.aiMatchScore && (
                      <div className="px-3 py-1.5 rounded-xl bg-[#3f6212]/20 border border-[#3f6212]/50 text-xs flex items-center space-x-1.5 text-[#bef264]">
                        <Sparkles className="w-4 h-4 text-[#bef264]" />
                        <span>AI Score: <strong className="text-[#fafafa] text-sm">{app.aiMatchScore}%</strong></span>
                      </div>
                    )}

                    <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase border ${
                      app.status === 'SELECTED' ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30' :
                      app.status === 'REJECTED' ? 'bg-rose-950 text-rose-300 border-rose-500/40' :
                      app.status === 'INTERVIEWING' ? 'bg-[#3f6212]/30 text-[#bef264] border-[#65a30d]' :
                      app.status === 'SHORTLISTED' ? 'bg-[#60a5fa]/10 text-[#60a5fa] border-[#60a5fa]/30' :
                      'bg-[#18181b] text-[#a1a1aa] border-[#27272a]'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>

                {app.aiFeedback && (
                  <p className="text-xs text-[#a1a1aa] bg-[#18181b] p-3 rounded-lg border border-[#27272a] mb-4 leading-relaxed font-sans">
                    <strong className="text-[#bef264]">AI Evaluation Feedback:</strong> {app.aiFeedback}
                  </p>
                )}

                {/* Pipeline Transition Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#27272a]">
                  <span className="text-xs font-mono text-[#71717a]">Position: <strong className="text-[#fafafa]">{app.jobTitle}</strong></span>

                  <div className="flex items-center space-x-2">
                    {app.status === 'APPLIED' && (
                      <button
                        onClick={() => onUpdateAppStatus(app.id, 'SHORTLISTED')}
                        className="px-3 py-1.5 bg-[#18181b] hover:bg-[#27272a] text-[#60a5fa] border border-[#60a5fa]/40 text-xs font-mono font-medium rounded-lg transition-all"
                      >
                        Shortlist Candidate
                      </button>
                    )}

                    {(app.status === 'APPLIED' || app.status === 'SHORTLISTED') && (
                      <button
                        onClick={() => onUpdateAppStatus(app.id, 'INTERVIEWING', 'Invited for Technical Interview Round 1')}
                        className="px-3 py-1.5 bg-[#3f6212]/40 hover:bg-[#3f6212] text-[#bef264] hover:text-white border border-[#65a30d] text-xs font-mono font-medium rounded-lg transition-all"
                      >
                        Schedule Interview
                      </button>
                    )}

                    {app.status === 'INTERVIEWING' && (
                      <button
                        onClick={() => onUpdateAppStatus(app.id, 'SELECTED', 'Candidate demonstrated exceptional problem solving and systemic thinking.')}
                        className="px-3 py-1.5 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold text-xs rounded-lg transition-all"
                      >
                        Issue Offer (Select)
                      </button>
                    )}

                    {app.status !== 'REJECTED' && app.status !== 'SELECTED' && (
                      <button
                        onClick={() => onUpdateAppStatus(app.id, 'REJECTED', 'Did not meet technical bar for current round.')}
                        className="px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-200 text-xs font-mono font-medium rounded-lg border border-rose-800/50 transition-all"
                      >
                        Reject
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal for Creating New Placement Drive */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-[#09090b]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#18181b] border border-[#27272a] rounded-2xl max-w-xl w-full p-6 text-[#fafafa] shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-[#fafafa] flex items-center space-x-2 border-b border-[#27272a] pb-3">
              <Building2 className="w-5 h-5 text-[#bef264]" />
              <span>Post New Placement Drive</span>
            </h2>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Job Title / Designation</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Software Engineer - Cloud"
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">CTC Package (LPA)</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={formData.ctcLpa}
                    onChange={(e) => setFormData({ ...formData, ctcLpa: e.target.value })}
                    className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>
                <div>
                  <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Job Location</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Minimum CGPA Criterion</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    required
                    value={formData.minCgpa}
                    onChange={(e) => setFormData({ ...formData, minCgpa: e.target.value })}
                    className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>
                <div>
                  <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Maximum Allowed Backlogs</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.maxBacklogs}
                    onChange={(e) => setFormData({ ...formData, maxBacklogs: e.target.value })}
                    className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Allowed Departments (comma separated)</label>
                <input
                  type="text"
                  required
                  value={formData.allowedDepartments}
                  onChange={(e) => setFormData({ ...formData, allowedDepartments: e.target.value })}
                  className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                />
              </div>

              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Job Description & Skill Requirements</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe duties, technical stack, interview process..."
                  value={formData.jobDescription}
                  onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                  className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-[#27272a]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-[#09090b] hover:bg-[#27272a] text-[#a1a1aa] rounded-lg text-xs font-mono"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold rounded-lg text-xs"
                >
                  Publish Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
