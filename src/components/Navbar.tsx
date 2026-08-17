import React from 'react';
import { Role, User } from '../types';
import { PlaceMateLogo } from './PlaceMateLogo';
import { GraduationCap, Briefcase, UserCheck, ShieldCheck, FileCode, Sparkles, LogIn, UserPlus, LogOut, Mail } from 'lucide-react';

interface NavbarProps {
  currentRole: Role;
  onRoleChange: (role: Role) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAiScorer: () => void;
  onOpenCodeExplorer: () => void;
  onOpenSmtpSettings: () => void;
  appliedCount: number;
  currentUser: User | null;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  activeTab,
  onTabChange,
  onOpenAiScorer,
  onOpenCodeExplorer,
  onOpenSmtpSettings,
  appliedCount,
  currentUser,
  onOpenAuth,
  onLogout
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur border-b border-[#27272a] text-[#fafafa] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('dashboard')}>
            <PlaceMateLogo size="md" showText={true} subText="JSSATEB Placement Portal • Spring Boot 3.2" />
          </div>

          {/* Role Switcher - Bento Pill */}
          <div className="hidden lg:flex items-center bg-[#18181b] p-1 rounded-xl border border-[#27272a]">
            <button
              onClick={() => { onRoleChange('STUDENT'); onTabChange('dashboard'); }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                currentRole === 'STUDENT'
                  ? 'bg-[#3f6212] text-white font-semibold border border-[#65a30d] shadow-sm'
                  : 'text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a]/60'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student</span>
              {appliedCount > 0 && (
                <span className="ml-1 bg-[#65a30d] text-zinc-950 px-1.5 py-0.2 text-[10px] font-bold rounded-full font-mono">
                  {appliedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => { onRoleChange('COMPANY'); onTabChange('dashboard'); }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                currentRole === 'COMPANY'
                  ? 'bg-[#3f6212] text-white font-semibold border border-[#65a30d] shadow-sm'
                  : 'text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a]/60'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Recruiter</span>
            </button>

            <button
              onClick={() => { onRoleChange('OFFICER'); onTabChange('dashboard'); }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                currentRole === 'OFFICER'
                  ? 'bg-[#3f6212] text-white font-semibold border border-[#65a30d] shadow-sm'
                  : 'text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a]/60'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Placement Officer</span>
            </button>

            <button
              onClick={() => { onRoleChange('ADMIN'); onTabChange('dashboard'); }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                currentRole === 'ADMIN'
                  ? 'bg-[#3f6212] text-white font-semibold border border-[#65a30d] shadow-sm'
                  : 'text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a]/60'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>

          {/* Action Tools & User Profile / Login */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenSmtpSettings}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#18181b] hover:bg-[#27272a] text-[#bef264] border border-[#3f6212]/60 hover:border-[#65a30d] transition-all cursor-pointer"
              title="Configure Real Email SMTP Server"
            >
              <Mail className="w-3.5 h-3.5 text-[#bef264]" />
              <span className="hidden xl:inline">Real Email</span>
            </button>

            <button
              onClick={() => onTabChange('analytics')}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-all cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-[#18181b] text-[#bef264] border-[#65a30d]'
                  : 'text-[#a1a1aa] border-[#27272a] hover:bg-[#18181b] hover:text-[#fafafa]'
              }`}
            >
              Analytics
            </button>

            <button
              onClick={onOpenAiScorer}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#18181b] text-[#bef264] border border-[#3f6212]/60 hover:border-[#65a30d] hover:bg-[#27272a] transition-all shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#bef264] animate-pulse" />
              <span>AI Scorer</span>
            </button>

            <button
              onClick={onOpenCodeExplorer}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#18181b] hover:bg-[#27272a] text-[#fafafa] border border-[#27272a] transition-all cursor-pointer"
            >
              <FileCode className="w-3.5 h-3.5 text-[#10b981]" />
              <span>Source</span>
            </button>


            {/* Auth Buttons / Profile Indicator */}
            {currentUser ? (
              <div className="flex items-center space-x-2 bg-[#18181b] p-1 pr-2 rounded-xl border border-[#27272a]">
                <div className="w-7 h-7 rounded-lg bg-[#3f6212]/40 text-[#bef264] border border-[#65a30d]/50 flex items-center justify-center font-bold text-xs font-mono">
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="hidden md:block text-left font-mono">
                  <div className="text-[11px] font-bold text-[#fafafa] truncate max-w-[110px] leading-tight">
                    {currentUser.name}
                  </div>
                  <div className="text-[9px] text-[#bef264] font-semibold">
                    {currentUser.role}
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-1.5 text-[#a1a1aa] hover:text-rose-400 hover:bg-[#09090b] rounded-lg transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1 font-mono text-xs">
                <button
                  onClick={() => onOpenAuth('login')}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-[#18181b] hover:bg-[#27272a] text-[#fafafa] rounded-lg border border-[#27272a] transition-all cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#bef264]" />
                  <span>Sign In</span>
                </button>

                <button
                  onClick={() => onOpenAuth('register')}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold rounded-lg transition-all cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5 text-zinc-950" />
                  <span className="hidden sm:inline">Register</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

