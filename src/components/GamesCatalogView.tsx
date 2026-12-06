import React, { useState } from 'react';
import { CM_VIJAY_GAME } from '../data/gameConfig.ts';
import { ArrowRight, Bell, Check, CheckCircle2, Circle, ExternalLink, Loader2 } from 'lucide-react';
import { analytics } from '../utils/analytics.ts';

interface GamesCatalogViewProps {
  onSelectGame: (gameId: string) => void;
  onOpenWaitlist: () => void;
}

interface DevelopmentMilestone {
  id: 'concept' | 'prototype' | 'alpha' | 'beta';
  label: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  summary: string;
}

const LEO_MILESTONES: DevelopmentMilestone[] = [
  {
    id: 'concept',
    label: 'Concept',
    status: 'Completed',
    summary: 'Café setting, visual tone, character silhouettes, and Tamil cinema-inspired action direction finalized.',
  },
  {
    id: 'prototype',
    label: 'Prototype',
    status: 'Completed',
    summary: 'Core top-down movement, café brawling loop, and first playable gameplay previews built and shared.',
  },
  {
    id: 'alpha',
    label: 'Alpha',
    status: 'In Progress',
    summary: 'Expanding combat encounters, enemy AI, visual polish, and responsive touch controls for mobile.',
  },
  {
    id: 'beta',
    label: 'Beta',
    status: 'Upcoming',
    summary: 'Community playtesting, Android performance tuning, and final release preparation ahead of launch.',
  },
];

export const GamesCatalogView: React.FC<GamesCatalogViewProps> = ({
  onSelectGame,
}) => {
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<DevelopmentMilestone['id']>('alpha');
  const [leoEmail, setLeoEmail] = useState('');
  const [leoStatus, setLeoStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [leoMessage, setLeoMessage] = useState('');

  const activeMilestone =
    LEO_MILESTONES.find((m) => m.id === selectedMilestoneId) || LEO_MILESTONES[2];

  const handleLeoNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = leoEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmed)) {
      setLeoStatus('error');
      setLeoMessage('Please enter a valid email address.');
      return;
    }

    setLeoStatus('submitting');
    setLeoMessage('');

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          game: 'LEO: The Game',
          platformPreference: 'Android',
          consentAccepted: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not register your email. Please try again.');
      }

      setLeoStatus('success');
      setLeoMessage(data.message || "You're on the list for LEO: The Game launch updates!");
      setLeoEmail('');
      analytics.track('leo_notify_signup', { label: data.alreadyRegistered ? 'duplicate' : 'new' });
    } catch (err) {
      setLeoStatus('error');
      setLeoMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="py-12 sm:py-24 bg-[#17130F] text-[#F6ECDD] min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
        {/* Page Title */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <div className="text-xs font-cinzel font-semibold tracking-[0.25em] text-[#C99A45] uppercase">
            VYRA GAMES PORTFOLIO
          </div>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F6ECDD]">
            Worlds Waiting to Be Explored.
          </h1>
          <p className="text-sm sm:text-lg text-[#F6ECDD]/80 leading-relaxed">
            Every game begins with an idea. Discover the projects we're bringing to life with distinctive visual worlds and engaging gameplay.
          </p>
        </div>

        {/* Featured Game Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Main Card: CM Vijay – Street Battle */}
          <div className="lg:col-span-7 rounded-2xl bg-[#211C16] border border-[#C99A45]/40 overflow-hidden shadow-2xl flex flex-col justify-between group">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 p-5 sm:p-8">
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative w-full max-w-[260px] sm:max-w-[280px] aspect-square rounded-2xl overflow-hidden border-2 border-[#C99A45]/40 shadow-xl bg-[#17120D]">
                  <img
                    src="/assets/cm-vijay.webp"
                    alt={CM_VIJAY_GAME.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#C99A45] font-cinzel font-semibold mb-1">
                    <span>{CM_VIJAY_GAME.genre}</span>
                  </div>
                  <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#F6ECDD] tracking-wide">
                    {CM_VIJAY_GAME.title}
                  </h2>
                  <div className="text-xs font-mono text-[#E6C99A]/80 mt-1">
                    Platform: {CM_VIJAY_GAME.platforms[0]}
                  </div>
                  <p className="text-xs sm:text-sm text-[#F6ECDD]/75 leading-relaxed mt-3">
                    {CM_VIJAY_GAME.description}
                  </p>
                </div>

                <div className="pt-2 text-xs font-mono text-[#C99A45]">
                  Status: {CM_VIJAY_GAME.statusBadge}
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-8 py-4 bg-[#1B1510] border-t border-[#79542D]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <a
                href={CM_VIJAY_GAME.playStoreUrl || 'https://play.google.com/store/apps/details?id=com.vyragames.streetbattle'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analytics.track('games_catalog_playstore_click')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 text-xs font-cinzel font-bold tracking-wider text-[#17130F] bg-[#C99A45] hover:bg-[#E6C99A] active:scale-95 rounded-md transition-all shadow-md"
              >
                <span>DOWNLOAD ON GOOGLE PLAY</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => {
                  analytics.track('games_catalog_view_details_click');
                  onSelectGame(CM_VIJAY_GAME.id);
                }}
                className="w-full sm:w-auto py-2 sm:py-0 inline-flex items-center justify-center gap-2 text-xs font-cinzel font-semibold tracking-wider text-[#F6ECDD] hover:text-[#C99A45] transition-colors"
              >
                <span>EXPLORE PROJECT SPECS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Upcoming Card: LEO: The Game with Interactive Milestone Tracker & Notify Me */}
          <div className="lg:col-span-5 rounded-2xl bg-[#1B1510] border border-[#79542D]/50 overflow-hidden flex flex-col justify-between shadow-xl group">
            <div className="p-5 sm:p-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden border border-[#C99A45]/40 bg-[#080807] shadow-lg">
                  <img
                    src="/assets/leo-cover.webp"
                    alt="LEO: The Game cover artwork"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="text-[11px] font-cinzel tracking-[0.18em] text-[#C99A45] uppercase font-semibold">
                    COMING SOON · FAN-MADE
                  </div>
                  <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#F6ECDD] leading-tight">
                    LEO: The Game
                  </h3>
                  <div className="text-xs font-mono text-[#E6C99A]/75">
                    Mobile · Cinematic Action
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#F6ECDD]/75 leading-relaxed">
                A quiet café. A dangerous world. Step into a fan-made mobile experience inspired by LEO — currently in development at VYRA Games.
              </p>

              {/* Interactive Mobile-Friendly Development Progress Timeline */}
              <div className="pt-4 border-t border-[#79542D]/35 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-cinzel font-semibold tracking-[0.16em] text-[#E6C99A] uppercase">
                    Development Progress
                  </span>
                  <span className="text-[11px] font-mono text-[#C99A45]">
                    Stage 3 of 4 · Alpha
                  </span>
                </div>

                {/* Progress Rail + 4 Interactive Touch-Friendly Steps */}
                <div className="relative pt-1">
                  <div
                    aria-hidden="true"
                    className="absolute top-[22px] left-[12.5%] right-[12.5%] h-[2px] bg-[#79542D]/35"
                  >
                    <div className="h-full w-2/3 bg-gradient-to-r from-[#C99A45] to-[#E6C99A]" />
                  </div>

                  <div
                    role="group"
                    aria-label="LEO: The Game development milestones"
                    className="relative grid grid-cols-4 gap-1 sm:gap-2"
                  >
                    {LEO_MILESTONES.map((milestone) => {
                      const isSelected = milestone.id === activeMilestone.id;
                      const isDone = milestone.status === 'Completed';
                      const isCurrent = milestone.status === 'In Progress';

                      return (
                        <button
                          key={milestone.id}
                          type="button"
                          onClick={() => {
                            setSelectedMilestoneId(milestone.id);
                            analytics.track('leo_milestone_select', { label: milestone.id });
                          }}
                          aria-pressed={isSelected}
                          aria-current={isCurrent ? 'step' : undefined}
                          className={`flex flex-col items-center gap-2 py-2 px-1 min-h-[64px] rounded-lg border transition-all focus-visible:outline-2 focus-visible:outline-[#C99A45] ${
                            isSelected
                              ? 'bg-[#261F17] border-[#C99A45]/70 shadow-sm'
                              : 'bg-transparent border-transparent hover:bg-[#211B14] hover:border-[#79542D]/40'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center border text-xs transition-colors ${
                              isDone
                                ? 'bg-[#C99A45] border-[#C99A45] text-[#17130F]'
                                : isCurrent
                                  ? 'bg-[#17130F] border-[#C99A45] text-[#C99A45] ring-2 ring-[#C99A45]/25'
                                  : 'bg-[#14100C] border-[#79542D]/60 text-[#F6ECDD]/40'
                            }`}
                          >
                            {isDone ? (
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            ) : isCurrent ? (
                              <span className="w-2.5 h-2.5 rounded-full bg-[#C99A45] animate-pulse" />
                            ) : (
                              <Circle className="w-3 h-3" />
                            )}
                          </span>
                          <span
                            className={`text-[11px] font-medium leading-tight text-center ${
                              isSelected || isCurrent
                                ? 'text-[#F6ECDD]'
                                : isDone
                                  ? 'text-[#E6C99A]/90'
                                  : 'text-[#F6ECDD]/50'
                            }`}
                          >
                            {milestone.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Milestone Detail Drawer */}
                <div
                  aria-live="polite"
                  className="p-3.5 rounded-lg bg-[#14100C] border border-[#79542D]/40 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-cinzel font-bold text-[#F6ECDD]">
                      {activeMilestone.label}
                    </span>
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider ${
                        activeMilestone.status === 'Upcoming'
                          ? 'text-[#F6ECDD]/55'
                          : 'text-[#C99A45]'
                      }`}
                    >
                      {activeMilestone.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#F6ECDD]/75 leading-relaxed">
                    {activeMilestone.summary}
                  </p>
                </div>
              </div>

              {/* Notify Me Email Sign-Up */}
              <div className="pt-4 border-t border-[#79542D]/35 space-y-3">
                <div className="flex items-center gap-2 text-xs font-cinzel font-semibold tracking-wider text-[#E6C99A] uppercase">
                  <Bell className="w-3.5 h-3.5 text-[#C99A45]" />
                  <span>Get Notified at Launch</span>
                </div>

                {leoStatus === 'success' ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#C99A45]/10 border border-[#C99A45]/40 text-xs text-[#E6C99A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99A45] shrink-0 mt-0.5" />
                    <span>{leoMessage}</span>
                  </div>
                ) : (
                  <form onSubmit={handleLeoNotifySubmit} className="space-y-2.5" noValidate>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <label htmlFor="catalog-leo-email" className="sr-only">
                        Email address for LEO: The Game launch updates
                      </label>
                      <input
                        id="catalog-leo-email"
                        type="email"
                        required
                        value={leoEmail}
                        onChange={(e) => {
                          setLeoEmail(e.target.value);
                          if (leoStatus === 'error') {
                            setLeoStatus('idle');
                            setLeoMessage('');
                          }
                        }}
                        placeholder="Enter your email"
                        disabled={leoStatus === 'submitting'}
                        className="flex-1 min-w-0 px-3.5 py-3 sm:py-2.5 text-base sm:text-sm bg-[#120F0C] border border-[#79542D]/50 rounded-md text-[#F6ECDD] placeholder:text-[#F6ECDD]/40 focus:outline-none focus:border-[#C99A45] transition-colors disabled:opacity-60"
                      />
                      <button
                        type="submit"
                        disabled={leoStatus === 'submitting'}
                        className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2.5 text-xs font-cinzel font-bold tracking-wider text-[#17130F] bg-[#C99A45] hover:bg-[#E6C99A] active:scale-95 rounded-md transition-all disabled:opacity-60"
                      >
                        {leoStatus === 'submitting' ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>SAVING</span>
                          </>
                        ) : (
                          <span>NOTIFY ME</span>
                        )}
                      </button>
                    </div>
                    {leoStatus === 'error' && leoMessage && (
                      <p role="alert" className="text-xs text-red-400">
                        {leoMessage}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            <div className="px-5 sm:px-8 py-3.5 bg-[#16120E] border-t border-[#79542D]/30">
              <span className="text-[11px] font-mono text-[#E6C99A]/60 block">
                We only email launch dates and playable build announcements. No spam.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
