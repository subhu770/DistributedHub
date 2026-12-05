'use client';

import React, { useState } from 'react';
import { DISTRIBUTED_ENGINES } from '@/data/engines';
import { DistributedEngine } from '@/types/systems';
import { Navbar } from '@/components/Navbar';
import { HeroCommandDeck } from '@/components/HeroCommandDeck';
import { TopologyMatrix } from '@/components/TopologyMatrix';
import { AlgorithmComparator } from '@/components/AlgorithmComparator';
import { BenchmarkConsole } from '@/components/BenchmarkConsole';
import { EngineDeepDiveDrawer } from '@/components/EngineDeepDiveDrawer';
import { ResumeModal } from '@/components/ResumeModal';
import { Footer } from '@/components/Footer';

/**
 * DistributedHub Master Systems Topology & Command Console.
 */
export default function DistributedHubPage() {
  const [inspectedEngine, setInspectedEngine] =
    useState<DistributedEngine | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar onOpenResumeModal={() => setResumeOpen(true)} />

      <main className="flex-1">
        <HeroCommandDeck />
        <TopologyMatrix
          engines={DISTRIBUTED_ENGINES}
          onInspectEngine={setInspectedEngine}
        />
        <AlgorithmComparator />
        <BenchmarkConsole />
      </main>

      <Footer onOpenResumeModal={() => setResumeOpen(true)} />

      <EngineDeepDiveDrawer
        engine={inspectedEngine}
        onClose={() => setInspectedEngine(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
