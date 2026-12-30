import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type {
  RepresentationMattersLabels,
  RepresentationStep,
} from '../../utils/representationMattersTranslations';
import './ExecutionMethodologySection.css';

interface ExecutionMethodologySectionProps {
  copy: RepresentationMattersLabels;
  stepsList: RepresentationStep[];
}

export default function ExecutionMethodologySection({
  copy,
  stepsList,
}: ExecutionMethodologySectionProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="rep-methodology-grid">
      {/* Left: Step selection */}
      <div className="lg:col-span-5">
        <span className="rep-methodology-eyebrow">{copy.methodLabel}</span>
        <h2 className="heading-serif text-3xl text-navy-900 leading-tight">
          {copy.methodTitle}
        </h2>
        <p className="text-slate-500 text-sm mt-3 font-light leading-relaxed">
          {copy.methodDesc}
        </p>

        <div className="mt-8 flex flex-col gap-y-3">
          {stepsList.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`flex items-center gap-x-4 p-4 rounded-xl text-left transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-navy-900 border-gold-500 text-white shadow shadow-navy-900/10'
                    : 'bg-white border-slate-100 hover:border-slate-300 text-slate-700'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? 'text-gold-500' : 'text-slate-400'
                  }`}
                >
                  {step.num}
                </span>
                <span className="font-sans font-bold text-sm flex-1">{step.title}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform ${
                    isActive ? 'text-gold-500 translate-x-1' : 'text-slate-300'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Step detailed view */}
      <div className="lg:col-span-7 rep-methodology-detail">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-left"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div>
                <span className="font-mono text-xs font-bold text-gold-500">
                  METHODOLOGY STAGE {stepsList[activeStep].num}
                </span>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mt-1">
                  {stepsList[activeStep].title}
                </h3>
              </div>
              <span className="text-slate-300 font-mono text-4xl font-extrabold">
                {stepsList[activeStep].num}
              </span>
            </div>

            <p className="text-slate-600 font-light text-sm leading-relaxed mb-6">
              {stepsList[activeStep].desc}
            </p>

            <div className="bg-white rounded-xl p-5 border border-slate-200/50">
              <h4 className="font-sans font-bold text-xs text-navy-900 uppercase tracking-wider mb-3">
                {copy.keyStageLabel}
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-500 font-light">
                <li className="flex gap-x-2">
                  <span className="text-gold-500 font-bold">•</span> {copy.stepDeliverable1}
                </li>
                <li className="flex gap-x-2">
                  <span className="text-gold-500 font-bold">•</span> {copy.stepDeliverable2}
                </li>
                <li className="flex gap-x-2">
                  <span className="text-gold-500 font-bold">•</span> {copy.stepDeliverable3}
                </li>
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-400">
          <span>{copy.stepFooterLeft}</span>
          <span>{copy.stepFooterRight}</span>
        </div>
      </div>
    </div>
  );
}
