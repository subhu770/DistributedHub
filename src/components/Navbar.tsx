'use client';

import React, { useState } from 'react';
import {
  Terminal,
  FileText,
  Mail,
  Check,
  Activity,
  Cpu,
  Layers,
  Gauge,
} from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';

interface NavbarProps {
  onOpenResumeModal?: () => void;
}

/**
 * Top Mission Control navigation bar featuring Subham Sethy's
 * engineering credentials, live cluster status, and 1-click recruiter actions.
 */
export function Navbar({ onOpenResumeModal }: NavbarProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('subhamsethy770@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback to mailto if clipboard permission is denied
      window.location.href = 'mailto:subhamsethy770@gmail.com';
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)]">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-base font-bold tracking-tight text-white sm:text-lg">
                Distributed<span className="text-cyan-400">Hub</span>
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 sm:inline-flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Cluster Online
              </span>
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              Subham Sethy <span className="text-slate-600">|</span> Distributed Systems Engineer · AIML · B.Tech
            </p>
          </div>
        </div>

        {/* Section Navigation */}
        <nav className="hidden items-center gap-1 rounded-lg border border-slate-800/80 bg-slate-900/60 p-1 md:flex">
          <a
            href="#topology"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            <Layers className="h-3.5 w-3.5" />
            Topology (10)
          </a>
          <a
            href="#comparator"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            <Cpu className="h-3.5 w-3.5" />
            Comparator
          </a>
          <a
            href="#benchmarks"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            <Gauge className="h-3.5 w-3.5" />
            Benchmarks
          </a>
        </nav>

        {/* Recruiter Quick Actions */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/subhu770"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">github.com/subhu770</span>
            <span className="sm:hidden">GitHub</span>
          </a>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 font-mono text-xs font-medium text-violet-200 transition hover:border-violet-400 hover:bg-violet-500/20"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            title="Copy contact email or open mail client"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/25"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Mail className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Contact</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sub-bar telemetry strip on mobile/tablet */}
      <div className="flex items-center justify-between border-t border-slate-800/70 bg-slate-950/90 px-4 py-1.5 font-mono text-[10px] text-slate-400 md:hidden">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <Activity className="h-3 w-3" /> 10/10 ENGINES HEALTHY
        </span>
        <div className="flex gap-3">
          <a href="#topology" className="hover:text-cyan-300">
            Topology
          </a>
          <a href="#comparator" className="hover:text-cyan-300">
            Comparator
          </a>
          <a href="#benchmarks" className="hover:text-cyan-300">
            Benchmarks
          </a>
        </div>
      </div>
    </header>
  );
}
