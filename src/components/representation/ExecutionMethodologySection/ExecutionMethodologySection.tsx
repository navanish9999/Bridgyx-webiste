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
      <div className="rep-methodology-left">
        <span className="rep-methodology-eyebrow">{copy.methodLabel}</span>
        <h2 className="rep-methodology-title">{copy.methodTitle}</h2>
        <p className="rep-methodology-desc">{copy.methodDesc}</p>

        <div className="rep-steps-list">
          {stepsList.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`rep-step-btn ${isActive ? 'rep-step-btn-active' : ''}`}
              >
                <span className="rep-step-num">{step.num}</span>
                <span className="rep-step-title">{step.title}</span>
                <ArrowRight className="rep-step-arrow" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="rep-methodology-detail">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rep-detail-motion"
          >
            <div className="rep-detail-head">
              <div>
                <span className="rep-detail-stage">
                  METHODOLOGY STAGE {stepsList[activeStep].num}
                </span>
                <h3 className="rep-detail-title">{stepsList[activeStep].title}</h3>
              </div>
              <span className="rep-detail-big-num">{stepsList[activeStep].num}</span>
            </div>

            <p className="rep-detail-desc">{stepsList[activeStep].desc}</p>

            <div className="rep-deliverables-box">
              <h4 className="rep-deliverables-title">{copy.keyStageLabel}</h4>
              <ul className="rep-deliverables-list">
                <li className="rep-deliverables-item">
                  <span className="rep-deliverables-bullet">•</span> {copy.stepDeliverable1}
                </li>
                <li className="rep-deliverables-item">
                  <span className="rep-deliverables-bullet">•</span> {copy.stepDeliverable2}
                </li>
                <li className="rep-deliverables-item">
                  <span className="rep-deliverables-bullet">•</span> {copy.stepDeliverable3}
                </li>
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="rep-detail-footer">
          <span>{copy.stepFooterLeft}</span>
          <span>{copy.stepFooterRight}</span>
        </div>
      </div>
    </div>
  );
}
