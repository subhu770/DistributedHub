'use client';

import React from 'react';
import { Mail, FileText, Terminal } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';

interface FooterProps {
  onOpenResumeModal?: () => void;
}

/**
 * Footer highlighting Subham Sethy's engineering profile and 1-click
 * recruiter links to GitHub, Resume, and Contact.
 */
export function Footer({ onOpenResumeModal }: FooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-sm font-bold text-white">
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>DistributedHub</span>
            <span className="text-slate-600">·</span>
            <span className="text-xs font-normal text-emerald-400">10/10 Engines Verified</span>
          </div>
          <p className="font-mono text-xs text-slate-400">
            Engineered by{' '}
            <span className="font-semibold text-slate-200">Subham Sethy</span> —
            Distributed Systems Engineer · AIML · B.Tech
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/subhu770"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            github.com/subhu770
          </a>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-violet-400/50 hover:text-violet-300"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume Summary
          </button>

          <a
            href="mailto:subhamsethy770@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 font-mono text-xs text-cyan-200 transition hover:bg-cyan-500/20"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
