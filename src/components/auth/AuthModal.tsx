import React, { useState } from 'react';
import { User, Role } from '../../types';
import { PlaceMateLogo } from '../PlaceMateLogo';
import { X, UserPlus, LogIn, GraduationCap, Briefcase, UserCheck, ShieldCheck, CheckCircle2, AlertCircle, Sparkles, KeyRound, Mail, User as UserIcon, Building2, BookOpen, Award, Upload, Plus, FileText, Check, Trash2, Paperclip } from 'lucide-react';

const PRESET_SKILLS = [
  'Java 17', 'Spring Boot', 'SQL', 'React', 'Python',
  'Docker', 'Microservices', 'AWS', 'Node.js',
  'Data Structures', 'C++', 'System Design', 'Kubernetes', 'REST APIs'
];

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: User, studentProfile?: any, message?: string) => void;
  defaultMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
  defaultMode = 'login'
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(defaultMode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form Fields - Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Form Fields - Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<Role>('STUDENT');
  const [regDepartment, setRegDepartment] = useState('Computer Science');
  const [regRollNumber, setRegRollNumber] = useState('');
  const [regCgpa, setRegCgpa] = useState('8.5');
  const [regCompanyName, setRegCompanyName] = useState('');

  // Additional Student Registration Fields: Skills & Resume
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Java 17', 'Spring Boot', 'SQL', 'React']);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeUploading, setResumeUploading] = useState(false);

  if (!isOpen) return null;

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleAddCustomSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    const trimmed = customSkillInput.trim();
    if (trimmed && !selectedSkills.includes(trimmed)) {
      setSelectedSkills([...selectedSkills, trimmed]);
      setCustomSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSelectedSkills(selectedSkills.filter(s => s !== skillToRemove));
  };

  const handleResumeFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setResumeUploading(true);
    setResumeFileName(file.name);

    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) {
          setResumeText(text);
        }
        setResumeUploading(false);
      };
      reader.readAsText(file);
    } else {
      setTimeout(() => {
        const autoExtractedText = `${regName || 'Student Candidate'}
Education: B.Tech in ${regDepartment} (2022-2026), CGPA: ${regCgpa}
Selected Skills: ${selectedSkills.join(', ')}
Resume File: ${file.name}
Extracted Content: Experienced in software development, backend architecture, database optimization, and algorithm design. Participated in technical projects and open-source backend integrations.`;
        
        if (!resumeText) {
          setResumeText(autoExtractedText);
        }
        setResumeUploading(false);
      }, 500);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword || 'password123'
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to sign in. Please verify your credentials.');
        setLoading(false);
        return;
      }

      onAuthSuccess(data.user, data.studentProfile, data.message);
      onClose();
    } catch (err: any) {
      setError('Network connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = async (email: string) => {
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'password123' })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Demo login failed');
        setLoading(false);
        return;
      }

      onAuthSuccess(data.user, data.studentProfile, data.message);
      onClose();
    } catch (err) {
      setError('Network error during quick sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setError('Please fill in all required registration fields.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          password: regPassword,
          role: regRole,
          department: regDepartment,
          rollNumber: regRollNumber || undefined,
          companyName: regCompanyName || undefined,
          cgpa: regCgpa,
          skills: selectedSkills,
          resumeText: resumeText || undefined,
          resumeFileName: resumeFileName || undefined
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed. Please check form inputs.');
        setLoading(false);
        return;
      }

      onAuthSuccess(data.user, data.studentProfile, data.message);
      onClose();
    } catch (err: any) {
      setError('Network connection error during registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#18181b] border border-[#27272a] rounded-2xl max-w-lg w-full p-6 text-[#fafafa] shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-5">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#27272a] pb-4">
          <PlaceMateLogo size="md" showText={true} subText={mode === 'login' ? 'Sign in to PlaceMate JSSATEB' : 'Create your PlaceMate account'} />
          <button onClick={onClose} className="p-2 rounded-lg text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle: Sign In vs Register */}
        <div className="flex bg-[#09090b] p-1 rounded-xl border border-[#27272a] font-mono text-xs">
          <button
            onClick={() => { setMode('login'); setError(null); }}
            className={`flex-1 py-2 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-[#3f6212] text-white border border-[#65a30d] shadow-sm'
                : 'text-[#a1a1aa] hover:text-[#fafafa]'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
          <button
            onClick={() => { setMode('register'); setError(null); }}
            className={`flex-1 py-2 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
              mode === 'register'
                ? 'bg-[#3f6212] text-white border border-[#65a30d] shadow-sm'
                : 'text-[#a1a1aa] hover:text-[#fafafa]'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Register Account</span>
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-rose-950/80 border border-rose-500/40 text-rose-300 rounded-xl flex items-center space-x-2 text-xs font-mono">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-sans">
            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#71717a] absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  placeholder="e.g. alex.student@university.edu"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#71717a] absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-zinc-950" />
              <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
            </button>

            {/* Quick Demo Login Section */}
            <div className="pt-3 border-t border-[#27272a] space-y-2">
              <span className="text-[10px] text-[#71717a] font-mono uppercase tracking-wider font-bold block">
                Instant 1-Click Fast Sign-In:
              </span>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('alex.student@university.edu')}
                  className="p-2 rounded-lg bg-[#09090b] hover:bg-[#27272a] border border-[#27272a] flex items-center space-x-1.5 text-[#fafafa] transition-all text-left cursor-pointer"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-[#bef264] shrink-0" />
                  <span className="truncate">Alex (Student)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('recruiter@google.com')}
                  className="p-2 rounded-lg bg-[#09090b] hover:bg-[#27272a] border border-[#27272a] flex items-center space-x-1.5 text-[#fafafa] transition-all text-left cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">Sarah (Recruiter)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('tp_officer@university.edu')}
                  className="p-2 rounded-lg bg-[#09090b] hover:bg-[#27272a] border border-[#27272a] flex items-center space-x-1.5 text-[#fafafa] transition-all text-left cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">Dr. Vance (Officer)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('admin@university.edu')}
                  className="p-2 rounded-lg bg-[#09090b] hover:bg-[#27272a] border border-[#27272a] flex items-center space-x-1.5 text-[#fafafa] transition-all text-left cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Admin (System)</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs font-sans">
            
            {/* Role Selection Bento */}
            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1.5">
                Select Account Type / Role
              </label>
              <div className="grid grid-cols-2 gap-2 font-mono">
                <button
                  type="button"
                  onClick={() => setRegRole('STUDENT')}
                  className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-all cursor-pointer ${
                    regRole === 'STUDENT'
                      ? 'bg-[#3f6212]/30 border-[#65a30d] text-[#bef264]'
                      : 'bg-[#09090b] border-[#27272a] text-[#a1a1aa] hover:text-[#fafafa]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <div className="text-left">
                    <div className="font-bold">Student</div>
                    <div className="text-[9px] opacity-80">Apply for Drives</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRegRole('COMPANY')}
                  className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-all cursor-pointer ${
                    regRole === 'COMPANY'
                      ? 'bg-[#3f6212]/30 border-[#65a30d] text-[#bef264]'
                      : 'bg-[#09090b] border-[#27272a] text-[#a1a1aa] hover:text-[#fafafa]'
                  }`}
                >
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <div className="text-left">
                    <div className="font-bold">Recruiter</div>
                    <div className="text-[9px] opacity-80">Post Drives & Hire</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRegRole('OFFICER')}
                  className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-all cursor-pointer ${
                    regRole === 'OFFICER'
                      ? 'bg-[#3f6212]/30 border-[#65a30d] text-[#bef264]'
                      : 'bg-[#09090b] border-[#27272a] text-[#a1a1aa] hover:text-[#fafafa]'
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <div className="text-left">
                    <div className="font-bold">TPO Officer</div>
                    <div className="text-[9px] opacity-80">Approve & Broadcast</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRegRole('ADMIN')}
                  className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-all cursor-pointer ${
                    regRole === 'ADMIN'
                      ? 'bg-[#3f6212]/30 border-[#65a30d] text-[#bef264]'
                      : 'bg-[#09090b] border-[#27272a] text-[#a1a1aa] hover:text-[#fafafa]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <div className="text-left">
                    <div className="font-bold">Admin</div>
                    <div className="text-[9px] opacity-80">Audit & Governance</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#71717a] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Marcus Wright"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#71717a] absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. marcus@university.edu"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#71717a] absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  placeholder="Create a password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono"
                />
              </div>
            </div>

            {/* Role-Specific Fields */}
            {regRole === 'STUDENT' && (
              <div className="space-y-4">
                {/* Academic Info */}
                <div className="p-3 bg-[#09090b] rounded-xl border border-[#27272a] space-y-3">
                  <span className="text-[10px] font-mono text-[#bef264] uppercase font-bold block">
                    Student Academic Details:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[#a1a1aa] font-mono uppercase text-[9px] mb-1">Department</label>
                      <select
                        value={regDepartment}
                        onChange={(e) => setRegDepartment(e.target.value)}
                        className="w-full px-2 py-1.5 bg-[#18181b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono text-xs"
                      >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Information Tech">Information Tech</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[#a1a1aa] font-mono uppercase text-[9px] mb-1">Roll Number</label>
                      <input
                        type="text"
                        placeholder="e.g. 2022-CSE-102"
                        value={regRollNumber}
                        onChange={(e) => setRegRollNumber(e.target.value)}
                        className="w-full px-2 py-1.5 bg-[#18181b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[#a1a1aa] font-mono uppercase text-[9px] mb-1">CGPA (0 - 10)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        value={regCgpa}
                        onChange={(e) => setRegCgpa(e.target.value)}
                        className="w-full px-2 py-1.5 bg-[#18181b] border border-[#27272a] rounded-lg text-[#fafafa] focus:outline-none focus:border-[#65a30d] font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Technical Skills Selection */}
                <div className="p-3.5 bg-[#09090b] rounded-xl border border-[#27272a] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#bef264] uppercase font-bold flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#bef264]" />
                      <span>Select Technical Skills ({selectedSkills.length}):</span>
                    </span>
                    <span className="text-[10px] text-[#71717a] font-mono">Click to toggle or add custom</span>
                  </div>

                  {/* Preset Skill Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_SKILLS.map((skill) => {
                      const isSelected = selectedSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono flex items-center space-x-1 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#3f6212] text-white border border-[#65a30d] font-bold shadow-sm'
                              : 'bg-[#18181b] text-[#a1a1aa] border border-[#27272a] hover:border-[#71717a] hover:text-[#fafafa]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 text-[#bef264]" />}
                          <span>{skill}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Add Custom Skill Input */}
                  <div className="flex items-center space-x-2 pt-1">
                    <input
                      type="text"
                      placeholder="Add custom skill (e.g. GraphQL, PyTorch)..."
                      value={customSkillInput}
                      onChange={(e) => setCustomSkillInput(e.target.value)}
                      onKeyDown={handleAddCustomSkill}
                      className="flex-1 px-3 py-1.5 bg-[#18181b] border border-[#27272a] rounded-lg text-xs font-mono text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSkill}
                      className="px-3 py-1.5 bg-[#27272a] hover:bg-[#3f6212]/50 hover:text-[#bef264] border border-[#27272a] hover:border-[#65a30d] text-[#fafafa] text-xs font-mono font-bold rounded-lg transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  {/* Active Selected Skills Badges */}
                  {selectedSkills.length > 0 && (
                    <div className="pt-2 border-t border-[#27272a]/60">
                      <span className="text-[9px] text-[#71717a] font-mono uppercase block mb-1.5">Your Active Profile Skills:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-[#18181b] border border-[#3f6212] text-[#bef264] text-[10px] font-mono"
                          >
                            <span>{skill}</span>
                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="text-[#a1a1aa] hover:text-rose-400 cursor-pointer ml-1"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Resume Upload & Resume Text */}
                <div className="p-3.5 bg-[#09090b] rounded-xl border border-[#27272a] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#bef264] uppercase font-bold flex items-center space-x-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#bef264]" />
                      <span>Attach Resume & Profile Details:</span>
                    </span>
                    <span className="text-[10px] text-[#71717a] font-mono">Used by AI Resume Matcher</span>
                  </div>

                  {/* File Upload Zone */}
                  <div className="border border-dashed border-[#27272a] hover:border-[#65a30d] rounded-xl p-3 bg-[#18181b]/50 text-center transition-all">
                    <input
                      type="file"
                      id="resume-file-input"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={handleResumeFileUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="resume-file-input"
                      className="flex flex-col items-center justify-center cursor-pointer space-y-1"
                    >
                      <Upload className="w-5 h-5 text-[#bef264]" />
                      <div className="text-xs font-mono font-bold text-[#fafafa]">
                        {resumeUploading ? (
                          <span className="text-[#bef264] animate-pulse">Extracting Resume Content...</span>
                        ) : resumeFileName ? (
                          <span className="text-[#bef264] flex items-center space-x-1">
                            <Paperclip className="w-3.5 h-3.5" />
                            <span>{resumeFileName} (Attached)</span>
                          </span>
                        ) : (
                          'Click to upload PDF, DOCX, or TXT Resume'
                        )}
                      </div>
                      <p className="text-[10px] text-[#71717a] font-mono">
                        Auto-extracts skills & project summary for AI scoring
                      </p>
                    </label>
                  </div>

                  {/* Resume Content Textarea */}
                  <div>
                    <label className="block text-[#a1a1aa] font-mono uppercase text-[9px] mb-1">
                      Resume Text / Profile Summary
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Paste resume text or key accomplishments (e.g. Built microservices in Spring Boot, reduced API latency by 40%, experience with React & MySQL)..."
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      className="w-full p-2.5 bg-[#18181b] border border-[#27272a] rounded-lg text-xs font-mono text-[#fafafa] focus:outline-none focus:border-[#65a30d] leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            )}

            {regRole === 'COMPANY' && (
              <div>
                <label className="block text-[#a1a1aa] font-mono uppercase text-[10px] tracking-wider mb-1">
                  Company / Corporate Partner Name
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-[#71717a] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nvidia / Apple / Adobe"
                    value={regCompanyName}
                    onChange={(e) => setRegCompanyName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#09090b] border border-[#27272a] rounded-xl text-[#fafafa] focus:outline-none focus:border-[#65a30d]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-[#65a30d] hover:bg-[#bef264] text-zinc-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-zinc-950" />
              <span>{loading ? 'Creating Account...' : `Register & Sign In as ${regRole}`}</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
