import React, { useState } from 'react';
import { PlacementDrive } from '../../types';
import { Shield, CheckCircle2, Send, Mail, Users, Bell, AlertTriangle, Radio, Settings, ExternalLink } from 'lucide-react';

interface OfficerDashboardProps {
  drives: PlacementDrive[];
  onApproveDrive: (driveId: string) => Promise<void>;
  onSendBroadcast: (
    title: string,
    body: string,
    recipientGroup: string,
    options?: { sendRealEmail?: boolean; customRecipientEmail?: string }
  ) => Promise<any>;
  onOpenSmtpSettings?: () => void;
}

export const OfficerDashboard: React.FC<OfficerDashboardProps> = ({
  drives,
  onApproveDrive,
  onSendBroadcast,
  onOpenSmtpSettings
}) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [recipientGroup, setRecipientGroup] = useState('All Registered Students');
  const [sendRealEmail, setSendRealEmail] = useState(true);
  const [customRecipientEmail, setCustomRecipientEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sentResult, setSentResult] = useState<any>(null);

  const pendingDrives = drives.filter(d => d.status === 'PENDING_APPROVAL');

  const handleBroadcastSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;
    setSending(true);
    setSentResult(null);
    try {
      const res = await onSendBroadcast(title, body, recipientGroup, {
        sendRealEmail,
        customRecipientEmail: customRecipientEmail.trim() || undefined
      });
      setTitle('');
      setBody('');
      setSentResult(res || { success: true });
    } catch (err: any) {
      setSentResult({ error: err.message || 'Failed to dispatch broadcast email' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Officer Header */}
      <div className="bg-[#18181b] border border-[#27272a] p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-[#bef264]" />
            <h1 className="text-xl font-bold text-[#fafafa]">Placement Officer Control Hub</h1>
          </div>
          <p className="text-xs text-[#a1a1aa] font-mono mt-1">Approve pending corporate drives, publish campus-wide placement notifications, and enforce institutional policies.</p>
        </div>

        <div className="flex items-center space-x-3 bg-[#09090b] px-4 py-2 rounded-xl border border-[#27272a] self-start md:self-auto font-mono text-xs">
          <Radio className="w-4 h-4 text-[#10b981] animate-pulse" />
          <span className="text-[#a1a1aa]">JPA Eligibility Engine: <strong className="text-[#10b981]">ACTIVE</strong></span>
        </div>
      </div>

      {/* Pending Drive Approvals Section */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#27272a] pb-3">
          <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Pending Corporate Drive Approvals</span>
          </h2>
          <span className="text-xs font-mono text-[#a1a1aa] bg-[#09090b] px-2.5 py-1 rounded border border-[#27272a]">
            {pendingDrives.length} Drives Awaiting Sign-off
          </span>
        </div>

        {pendingDrives.length === 0 ? (
          <div className="text-center py-6 text-[#71717a] text-xs font-mono bg-[#09090b] rounded-xl border border-[#27272a]">
            All submitted placement drives have been reviewed and approved.
          </div>
        ) : (
          <div className="space-y-3">
            {pendingDrives.map((drive) => (
              <div key={drive.id} className="bg-[#09090b] border border-[#27272a] p-4 rounded-xl flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#fafafa] text-sm">{drive.jobTitle} — {drive.companyName}</h3>
                  <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">Package: {drive.ctcLpa} LPA • Min CGPA: {drive.minCgpa} • Max Backlogs: {drive.maxBacklogs}</p>
                </div>
                <button
                  onClick={() => onApproveDrive(drive.id)}
                  className="flex items-center space-x-1.5 px-4 py-1.5 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold text-xs rounded-lg transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-zinc-950" />
                  <span>Approve & Publish</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Asynchronous Mail Notification Composer */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#27272a] pb-3">
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-[#bef264]" />
            <h2 className="text-base font-bold text-[#fafafa]">Broadcast Campus Email Announcement</h2>
          </div>

          {onOpenSmtpSettings && (
            <button
              type="button"
              onClick={onOpenSmtpSettings}
              className="flex items-center space-x-1.5 px-3 py-1 bg-[#09090b] hover:bg-[#27272a] text-[#bef264] border border-[#3f6212]/60 rounded-lg text-xs font-mono font-medium transition-all"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Configure SMTP Server</span>
            </button>
          )}
        </div>

        {sentResult && (
          <div className={`p-4 border text-xs font-mono rounded-xl space-y-2 ${
            sentResult.error 
              ? 'bg-rose-950/30 border-rose-800 text-rose-300' 
              : 'bg-[#3f6212]/20 border-[#65a30d] text-[#bef264]'
          }`}>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="font-bold">{sentResult.message || 'Email announcement dispatched!'}</span>
            </div>

            {sentResult.realEmailResult?.previewUrl && (
              <div className="flex items-center justify-between pt-2 border-t border-[#65a30d]/30 text-[11px]">
                <span>Ethereal SMTP Test Preview:</span>
                <a
                  href={sentResult.realEmailResult.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white bg-[#65a30d] px-2.5 py-1 rounded font-bold hover:underline flex items-center space-x-1"
                >
                  <span>Open Sent Email Preview</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleBroadcastSubmit} className="space-y-4 text-xs font-sans">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Announcement Subject / Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Schedule for Google SDE-1 Technical Round 1"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
              />
            </div>
            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">Target Recipient Group</label>
              <select
                value={recipientGroup}
                onChange={(e) => setRecipientGroup(e.target.value)}
                className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
              >
                <option value="All Registered Students" className="bg-[#18181b]">All Registered Students (480)</option>
                <option value="Final Year CSE & IT Students" className="bg-[#18181b]">Final Year CSE & IT Students (220)</option>
                <option value="Shortlisted Candidates Only" className="bg-[#18181b]">Shortlisted Candidates Only</option>
              </select>
            </div>
          </div>

          <div className="p-3 bg-[#09090b] border border-[#27272a] rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 text-[#fafafa] font-mono text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={sendRealEmail}
                  onChange={(e) => setSendRealEmail(e.target.checked)}
                  className="w-4 h-4 accent-[#65a30d] rounded"
                />
                <span className="font-bold text-[#bef264]">Dispatch Real Email via Nodemailer SMTP</span>
              </label>

              {onOpenSmtpSettings && (
                <button
                  type="button"
                  onClick={onOpenSmtpSettings}
                  className="text-[11px] text-[#65a30d] hover:underline font-mono"
                >
                  SMTP Settings ➔
                </button>
              )}
            </div>

            {sendRealEmail && (
              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] mb-1">
                  Custom Specific Recipient Email (Optional — e.g. test directly to your inbox)
                </label>
                <input
                  type="email"
                  placeholder="e.g. your.personal.email@gmail.com"
                  value={customRecipientEmail}
                  onChange={(e) => setCustomRecipientEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-[#18181b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">HTML Email Content</label>
            <textarea
              rows={4}
              required
              placeholder="Enter details regarding time, venue, or shortlisting updates..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full px-3 py-2 bg-[#09090b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="flex items-center space-x-2 px-5 py-2.5 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold rounded-xl text-xs shadow-md transition-all disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-4 h-4 text-zinc-950" />
            <span>{sending ? 'Dispatching Real Email...' : 'Broadcast Real Email Notification'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

