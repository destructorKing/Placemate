import React, { useState, useEffect } from 'react';
import { Role, User, StudentProfile, PlacementDrive, Application } from './types';
import { Navbar } from './components/Navbar';
import { StudentDashboard } from './components/student/StudentDashboard';
import { CompanyDashboard } from './components/company/CompanyDashboard';
import { OfficerDashboard } from './components/officer/OfficerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { ResumeScorerModal } from './components/ai/ResumeScorerModal';
import { BackendCodeExplorer } from './components/code/BackendCodeExplorer';
import { SmtpSettingsModal } from './components/email/SmtpSettingsModal';
import { AuthModal } from './components/auth/AuthModal';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>('STUDENT');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics'>('dashboard');

  // Modals state
  const [showAiScorer, setShowAiScorer] = useState(false);
  const [showCodeExplorer, setShowCodeExplorer] = useState(false);
  const [showSmtpSettings, setShowSmtpSettings] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [selectedDriveForAi, setSelectedDriveForAi] = useState<PlacementDrive | null>(null);


  // App Data State
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const loadData = async () => {
    try {
      const [authRes, profRes, drivesRes, appsRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/student/profile'),
        fetch('/api/drives'),
        fetch('/api/applications')
      ]);

      const authData = await authRes.json();
      const profData = await profRes.json();
      const drivesData = await drivesRes.json();
      const appsData = await appsRes.json();

      if (authData.user) {
        setCurrentUser(authData.user);
        if (authData.user.role) {
          setCurrentRole(authData.user.role);
        }
      }
      if (profData.data) setProfile(profData.data);
      if (drivesData.data) setDrives(drivesData.data);
      if (appsData.data) setApplications(appsData.data);
    } catch (err) {
      console.error("Failed to load initial portal data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAuthSuccess = (user: User, studentProfile?: StudentProfile, message?: string) => {
    setCurrentUser(user);
    setCurrentRole(user.role);
    if (studentProfile) setProfile(studentProfile);
    showToast(message || `Signed in as ${user.name} (${user.role})`);
    loadData();
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setCurrentUser(null);
      showToast('Signed out successfully.');
      loadData();
    } catch (err) {
      showToast('Error logging out', 'error');
    }
  };

  const handleApplyToDrive = async (driveId: string) => {
    try {
      const res = await fetch('/api/applications/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driveId })
      });
      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || 'Failed to apply for drive', 'error');
        return;
      }

      showToast(data.message || 'Applied successfully!');
      await loadData();
    } catch (err: any) {
      showToast('Network error when applying', 'error');
    }
  };

  const handleCreateDrive = async (driveData: Partial<PlacementDrive>) => {
    try {
      const res = await fetch('/api/drives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(driveData)
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to post drive', 'error');
        return;
      }
      showToast('Drive submitted successfully!');
      await loadData();
    } catch (err) {
      showToast('Network error when posting drive', 'error');
    }
  };

  const handleApproveDrive = async (driveId: string) => {
    try {
      const res = await fetch(`/api/drives/${driveId}/approve`, {
        method: 'PATCH'
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to approve drive', 'error');
        return;
      }
      showToast('Placement drive approved and published!');
      await loadData();
    } catch (err) {
      showToast('Network error when approving drive', 'error');
    }
  };

  const handleUpdateAppStatus = async (appId: string, status: string, roundFeedback?: string) => {
    try {
      const res = await fetch(`/api/applications/${appId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, roundFeedback })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to update application', 'error');
        return;
      }
      showToast(`Application transitioned to ${status}!`);
      await loadData();
    } catch (err) {
      showToast('Network error when updating status', 'error');
    }
  };

  const handleSendBroadcast = async (
    title: string,
    body: string,
    recipientGroup: string,
    options?: { sendRealEmail?: boolean; customRecipientEmail?: string }
  ) => {
    try {
      const res = await fetch('/api/notifications/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          body,
          recipientGroup,
          sendRealEmail: options?.sendRealEmail,
          customRecipientEmail: options?.customRecipientEmail
        })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to send broadcast email', 'error');
        throw new Error(data.error || 'Failed to send broadcast');
      }

      if (data.realEmailResult?.deliveredCount) {
        showToast(`Real email delivered to ${data.realEmailResult.deliveredCount} address(es)!`);
      } else {
        showToast('Broadcast notification task created successfully!');
      }

      return data;
    } catch (err: any) {
      showToast(err.message || 'Network error when sending broadcast', 'error');
      throw err;
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans antialiased selection:bg-[#3f6212] selection:text-white flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div className={`px-4 py-3 rounded-xl border shadow-2xl flex items-center space-x-2 text-xs font-semibold ${
            toastMessage.type === 'success'
              ? 'bg-emerald-950 border-emerald-500/50 text-emerald-200'
              : 'bg-rose-950 border-rose-500/50 text-rose-200'
          }`}>
            {toastMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenAiScorer={() => { setSelectedDriveForAi(null); setShowAiScorer(true); }}
        onOpenCodeExplorer={() => setShowCodeExplorer(true)}
        onOpenSmtpSettings={() => setShowSmtpSettings(true)}
        appliedCount={applications.length}
        currentUser={currentUser}
        onOpenAuth={(m = 'login') => {
          setAuthModalMode(m);
          setShowAuthModal(true);
        }}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'analytics' ? (
          <AnalyticsView />
        ) : (
          <>
            {currentRole === 'STUDENT' && profile && (
              <StudentDashboard
                profile={profile}
                drives={drives}
                applications={applications}
                onApply={handleApplyToDrive}
                onOpenAiScorerWithDrive={(drive) => {
                  setSelectedDriveForAi(drive);
                  setShowAiScorer(true);
                }}
              />
            )}

            {currentRole === 'COMPANY' && (
              <CompanyDashboard
                drives={drives}
                applications={applications}
                onCreateDrive={handleCreateDrive}
                onUpdateAppStatus={handleUpdateAppStatus}
              />
            )}

            {currentRole === 'OFFICER' && (
              <OfficerDashboard
                drives={drives}
                onApproveDrive={handleApproveDrive}
                onSendBroadcast={handleSendBroadcast}
                onOpenSmtpSettings={() => setShowSmtpSettings(true)}
              />
            )}

            {currentRole === 'ADMIN' && (
              <AdminDashboard />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#18181b] border-t border-[#27272a] text-xs text-[#a1a1aa] py-6 mt-12 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-[#fafafa]">PlaceMate JSSATEB Portal</span>
            <span>•</span>
            <span>Java 17, Spring Boot 3.2, MySQL 8.0 & React 19</span>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={() => setShowSmtpSettings(true)} className="text-[#bef264] hover:underline">
              Email SMTP Settings
            </button>
            <button onClick={() => setShowCodeExplorer(true)} className="text-[#10b981] hover:underline">
              Inspect Spring Boot Codebase
            </button>
            <button onClick={() => setShowAiScorer(true)} className="text-[#bef264] hover:underline">
              AI Resume Scorer
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ResumeScorerModal
        isOpen={showAiScorer}
        onClose={() => setShowAiScorer(false)}
        drives={drives}
        defaultDrive={selectedDriveForAi}
        defaultResumeText={profile?.resumeText}
      />

      <BackendCodeExplorer
        isOpen={showCodeExplorer}
        onClose={() => setShowCodeExplorer(false)}
      />

      <SmtpSettingsModal
        isOpen={showSmtpSettings}
        onClose={() => setShowSmtpSettings(false)}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={handleAuthSuccess}
        defaultMode={authModalMode}
      />
    </div>
  );
}
