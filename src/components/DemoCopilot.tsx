import React from 'react';
import { 
  Play, RotateCcw, ArrowRight, ArrowLeft, Shield, 
  HelpCircle, User, Network, CheckCircle2 
} from 'lucide-react';
import { DemoStep } from '../types';

interface DemoCopilotProps {
  steps: DemoStep[];
  currentStepId: number;
  onSelectStep: (stepId: number) => void;
  onReset: () => void;
}

export default function DemoCopilot({ steps, currentStepId, onSelectStep, onReset }: DemoCopilotProps) {
  const currentStep = steps.find(s => s.id === currentStepId) || steps[0];

  const handlePrev = () => {
    if (currentStepId > 1) {
      onSelectStep(currentStepId - 1);
    }
  };

  const handleNext = () => {
    if (currentStepId < steps.length) {
      onSelectStep(currentStepId + 1);
    }
  };

  return (
    <div className="bg-zinc-950 border border-amber-500/20 rounded-2xl p-4.5 shadow-[0_4px_20px_rgba(245,158,11,0.06)] relative overflow-hidden text-left">
      {/* Visual left accent light */}
      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-amber-500 to-amber-600"></div>

      <div className="flex flex-col xl:flex-row gap-4 justify-between items-start xl:items-center">
        
        {/* Left Side: Step summary */}
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] bg-amber-500 text-zinc-950 font-bold px-2 py-0.5 rounded font-mono uppercase tracking-wider">
              DEMO GUIDE • STEP {currentStep.id} OF {steps.length}
            </span>
            <span className="text-zinc-600">•</span>
            
            {/* Active Turn Indicator badge */}
            {currentStep.activeRole === 'driver' && (
              <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono font-bold flex items-center gap-1">
                <User className="h-3 w-3" />
                ACTIVE ACTION: DRIVER PORTAL (MOBILE APP ON RIGHT)
              </span>
            )}
            {currentStep.activeRole === 'dispatcher' && (
              <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-mono font-bold flex items-center gap-1">
                <Network className="h-3 w-3" />
                ACTIVE ACTION: DISPATCH CONSOLE (LEFT PANEL)
              </span>
            )}
            {currentStep.activeRole === 'system' && (
              <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-mono font-bold flex items-center gap-1">
                <Shield className="h-3 w-3" />
                DEMO SUMMARY: SYSTEM COMPLETED
              </span>
            )}
          </div>

          <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2 leading-tight">
            {currentStep.title}
            {currentStep.completed && <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-emerald-500/10 shrink-0" />}
          </h2>
          <p className="text-zinc-400 text-xs leading-relaxed font-sans">
            {currentStep.description}
          </p>
        </div>

        {/* Right Side: Navigation controllers */}
        <div className="flex items-center gap-2.5 shrink-0 w-full xl:w-auto justify-end border-t border-zinc-900 xl:border-t-0 pt-3 xl:pt-0">
          
          {/* Step dots Indicator */}
          <div className="hidden md:flex items-center gap-1 mr-2">
            {steps.map(s => (
              <button
                key={s.id}
                onClick={() => onSelectStep(s.id)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  s.id === currentStepId 
                    ? 'w-6 bg-amber-500' 
                    : s.completed 
                    ? 'w-2.5 bg-emerald-500' 
                    : 'w-2.5 bg-zinc-800 hover:bg-zinc-700'
                }`}
                title={s.title}
              />
            ))}
          </div>

          <div className="flex gap-1.5">
            {/* Reset */}
            <button
              onClick={onReset}
              className="bg-zinc-900 hover:bg-zinc-850 hover:text-zinc-100 text-zinc-400 p-2 rounded-lg border border-zinc-800 active:scale-95 transition-all cursor-pointer"
              title="Reset Demo to Beginning"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            {/* Back Arrow */}
            <button
              onClick={handlePrev}
              disabled={currentStepId === 1}
              className="bg-zinc-900 hover:bg-zinc-850 hover:text-zinc-100 text-zinc-400 p-2 rounded-lg border border-zinc-800 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {/* Fast-Forward Simulator Action Button */}
            <button
              onClick={handleNext}
              disabled={currentStepId === steps.length}
              className={`py-2 px-3.5 rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 shadow active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                currentStep.activeRole === 'system' || currentStep.completed
                  ? 'bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/60'
              }`}
            >
              <span>Auto-Simulate Step</span>
              <Play className="h-3 w-3 fill-current stroke-none" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
