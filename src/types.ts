/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Initiative {
  id: string;
  industry: string;
  subType: string;
  description: string;
  progress: number;
  phase: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'programs' | 'mice';
}
