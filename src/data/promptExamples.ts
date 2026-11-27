import { GeneratorFormValues } from '../types/prompt';

export const COMPARISON_EXAMPLE = {
  basic: {
    label: 'Basic Prompt',
    prompt: 'Explain pollution.',
    description: 'Short instructions provide limited context.',
  },
  improved: {
    label: 'Improved Prompt',
    prompt:
      'Act as an environmental science teacher. Explain air pollution in simple language for a college student. Include the causes, effects, prevention methods, and a short conclusion. Organize the answer using headings and bullet points.',
    description: 'Clear role, audience, scope, and output structure yield accurate, focused responses.',
  },
  generatorPreset: {
    task: 'Explain air pollution including causes, effects, and prevention methods',
    category: 'Education',
    tone: 'Professional',
    outputFormat: 'Bullet Points',
    audience: 'College Student',
    detailLevel: 'Detailed',
    includeExamples: true,
    additionalInstructions: 'Use simple language and include a short conclusion.',
  } satisfies GeneratorFormValues,
};

export interface PromptComponentGuide {
  id: string;
  name: string;
  colorClass: string;
  borderClass: string;
  accentTextClass: string;
  description: string;
  example: string;
}

export const PROMPT_COMPONENTS: PromptComponentGuide[] = [
  {
    id: 'role',
    name: 'Role',
    colorClass: 'bg-[#7C3AED]/10',
    borderClass: 'border-[#7C3AED]/30',
    accentTextClass: 'text-[#A855F7]',
    description: 'Tell the AI what expertise or perspective to use.',
    example: 'Act as a computer science professor.',
  },
  {
    id: 'task',
    name: 'Task',
    colorClass: 'bg-[#6366F1]/10',
    borderClass: 'border-[#6366F1]/30',
    accentTextClass: 'text-[#818CF8]',
    description: 'Clearly describe what the AI should do.',
    example: 'Explain deadlock.',
  },
  {
    id: 'context',
    name: 'Context',
    colorClass: 'bg-sky-500/10',
    borderClass: 'border-sky-500/30',
    accentTextClass: 'text-sky-400',
    description: 'Provide relevant background information.',
    example: 'The explanation is for a first-year engineering student.',
  },
  {
    id: 'constraints',
    name: 'Constraints',
    colorClass: 'bg-amber-500/10',
    borderClass: 'border-amber-500/30',
    accentTextClass: 'text-amber-400',
    description: 'Specify requirements or limitations.',
    example: 'Use simple English and include real-life examples.',
  },
  {
    id: 'output-format',
    name: 'Output Format',
    colorClass: 'bg-emerald-500/10',
    borderClass: 'border-emerald-500/30',
    accentTextClass: 'text-emerald-400',
    description: 'Tell the AI how to organize its response.',
    example: 'Use headings and bullet points.',
  },
];

export const COMPLETE_EXAMPLE_PROMPT =
  'Act as a computer science professor. Explain deadlock to a first-year engineering student. Use simple English and include real-life examples (such as traffic gridlock). Organize the explanation using clear headings and bullet points, ending with a brief summary.';
