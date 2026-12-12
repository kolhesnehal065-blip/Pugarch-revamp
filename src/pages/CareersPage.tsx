import React, { useEffect, useRef, useState } from 'react';
import { CAREER_ROLES, COMPANY_INFO, RouteKey } from '../data/pugarchData';
import { TiltCard } from '../components/TiltCard';

interface CareersPageProps {
  onNavigate: (route: RouteKey) => void;
  focusJoinFormSignal?: number;
}

export function CareersPage({ onNavigate, focusJoinFormSignal = 0 }: CareersPageProps) {
  const [roleFilter, setRoleFilter] = useState<'all' | 'Full-Time' | 'Internship'>('all');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [rolePosition, setRolePosition] = useState('');
  const [resumeFileName, setResumeFileName] = useState('No file chosen');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [motivation, setMotivation] = useState('');
  const [submittedDetails, setSubmittedDetails] = useState<{
    applicantName: string;
    role: string;
    fileName: string;
  } | null>(null);

  const joinFormRef = useRef<HTMLElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusJoinFormSignal > 0) {
      const timer = window.setTimeout(() => {
        joinFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [focusJoinFormSignal]);

  const visibleRoles = CAREER_ROLES.filter((role) => {
    if (roleFilter === 'all') return true;
    if (roleFilter === 'Internship') return role.type.toLowerCase().includes('internship');
    return role.type === 'Full-Time';
  });

  const handleSelectRole = (roleTitle: string) => {
    setRolePosition(roleTitle);
    setSubmittedDetails(null);
    joinFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeFileName(file ? file.name : 'No file chosen');
  };

  const handleApplySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim() || 'Candidate';
    setSubmittedDetails({
      applicantName: fullName,
      role: rolePosition.trim() || 'General Application',
      fileName: resumeFileName,
    });
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setLinkedinUrl('');
    setRolePosition('');
    setResumeFileName('No file chosen');
    setPortfolioUrl('');
    setMotivation('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <main className="relative z-10 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <nav className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#5D297D] cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-semibold">Careers &amp; Internships</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-mono font-semibold text-[#BC1823]">
                Careers at {COMPANY_INFO.name}
              </div>
              <h1
                className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Build Software That Operates in the Real World.
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Join our engineering, design, and field-systems teams across Nagpur and Mumbai—or apply for
                our industry-academia technical internship programs across Computer Science, IT, and Electronics.
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 border border-slate-200/70 rounded-2xl">
                {(['all', 'Full-Time', 'Internship'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRoleFilter(tab)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      roleFilter === tab
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab === 'all' ? `All Opportunities (${CAREER_ROLES.length})` : tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Open Roles Grid */}
          <div className="space-y-4">
            {visibleRoles.map((role) => (
              <TiltCard
                key={role.id}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft)"
              >
                <div className="tilt-inner flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                      <span className="text-[#5D297D] font-semibold">{role.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{role.experience}</span>
                    </div>
                    <h2 className="font-display font-extrabold text-xl text-slate-900">{role.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{role.summary}</p>
                    <div className="text-xs font-mono text-slate-500 pt-1">{role.skills.join(' · ')}</div>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSelectRole(role.title)}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#BC1823] to-[#5D297D] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Apply for Role →
                    </button>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Industry-Academia Internship Highlight */}
          <section className="mt-10 p-8 rounded-3xl bg-slate-50 border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="text-xs font-mono font-bold text-[#5D297D]">
                Campus &amp; Industry Collaboration
              </div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                Structured Multi-Month Engineering Internships
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                PugArch Technology partners with engineering institutions (including collaborations such as Sipna
                College of Engineering &amp; Technology) to deliver mentored, multi-month industrial training across
                Computer Science, IT, and Electronics—giving students hands-on production exposure before
                graduation.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  handleSelectRole(
                    CAREER_ROLES.find((r) => r.id === 'engineering-intern')?.title ??
                      'Software & IoT Engineering Internship Program',
                  )
                }
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Apply for Internship →
              </button>
            </div>
          </section>
        </div>

        {/* Join Us Application Form (Styled in PugArch's Light Architectural Theme) */}
        <section
          ref={joinFormRef}
          id="join-us-form"
          className="scroll-mt-24 pt-12 border-t border-slate-200"
        >
          <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-elevated)">
            <div className="mb-7">
              <div className="text-xs font-mono font-semibold text-[#5D297D]">Join Us</div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
                Be a Part of the PugArch Journey
              </h2>
              <p className="text-xs text-slate-500 mt-1.5">
                Submit your profile directly to our Nagpur &amp; Mumbai engineering recruitment desk.
              </p>
            </div>

            {submittedDetails && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start justify-between gap-4">
                <span>
                  ✓ Thank you, <strong>{submittedDetails.applicantName}</strong>! Your application for{' '}
                  <strong>{submittedDetails.role}</strong>
                  {submittedDetails.fileName !== 'No file chosen'
                    ? ` (Resume: ${submittedDetails.fileName})`
                    : ''}{' '}
                  has been received. Our team will review your profile and reach out via email.
                </span>
                <button
                  type="button"
                  onClick={() => setSubmittedDetails(null)}
                  className="text-xs font-semibold underline cursor-pointer shrink-0"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-4">
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-first-name" className="sr-only">
                    First Name
                  </label>
                  <input
                    id="join-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="join-last-name" className="sr-only">
                    Last Name
                  </label>
                  <input
                    id="join-last-name"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div>
                <label htmlFor="join-email" className="sr-only">
                  Email
                </label>
                <input
                  id="join-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                />
              </div>

              {/* Row 3: Phone Number & LinkedIn Profile URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-phone" className="sr-only">
                    Phone Number
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="join-linkedin" className="sr-only">
                    LinkedIn Profile URL
                  </label>
                  <input
                    id="join-linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="LinkedIn Profile URL"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 4: Role/Position & Choose File */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-role" className="sr-only">
                    Role/Position
                  </label>
                  <input
                    id="join-role"
                    type="text"
                    required
                    list="pugarch-role-options"
                    value={rolePosition}
                    onChange={(e) => setRolePosition(e.target.value)}
                    placeholder="Role/Position"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                  />
                  <datalist id="pugarch-role-options">
                    {CAREER_ROLES.map((r) => (
                      <option key={r.id} value={r.title} />
                    ))}
                  </datalist>
                </div>

                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus-within:border-[#5D297D] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/15 transition-colors">
                  <input
                    ref={fileInputRef}
                    id="join-resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="join-resume"
                    className="px-3.5 py-1.5 rounded-lg bg-[#5D297D] hover:bg-[#3F1A57] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Choose File
                  </label>
                  <span
                    className={`text-xs truncate ${
                      resumeFileName !== 'No file chosen' ? 'text-slate-900 font-medium' : 'text-slate-500'
                    }`}
                    title={resumeFileName}
                  >
                    {resumeFileName}
                  </span>
                </div>
              </div>

              {/* Row 5: Portfolio */}
              <div>
                <label htmlFor="join-portfolio" className="sr-only">
                  Portfolio
                </label>
                <input
                  id="join-portfolio"
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="Portfolio"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                />
              </div>

              {/* Row 6: Why Do You Want to Join PugArch? */}
              <div>
                <label htmlFor="join-why" className="sr-only">
                  Why Do You Want to Join PugArch?
                </label>
                <textarea
                  id="join-why"
                  rows={4}
                  required
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Why Do You Want to Join PugArch?"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#BC1823] to-[#5D297D] text-white text-sm font-semibold shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              >
                Apply Now
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
