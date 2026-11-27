export type PromptCategory = 'Education' | 'Coding' | 'Business' | 'Content Writing';

export type PromptTone = 'Professional' | 'Friendly' | 'Creative' | 'Academic' | 'Casual';

export type OutputFormat =
  | 'Paragraph'
  | 'Bullet Points'
  | 'Table'
  | 'Step-by-Step'
  | 'Question and Answer';

export type TargetAudience = 'Beginner' | 'College Student' | 'Professional' | 'General Audience';

export type DetailLevel = 'Short' | 'Medium' | 'Detailed';

export interface GeneratorFormValues {
  task: string;
  category: PromptCategory;
  tone: 'Professional' | 'Friendly' | 'Creative';
  outputFormat: 'Paragraph' | 'Bullet Points' | 'Table';
  audience: TargetAudience;
  detailLevel: DetailLevel;
  includeExamples: boolean;
  additionalInstructions: string;
}

export interface LabFormValues {
  role: string;
  task: string;
  context: string;
  constraints: string;
  tone: PromptTone;
  outputFormat: OutputFormat;
}

export interface QualityChecklistItem {
  id: string;
  label: string;
  passed: boolean;
  points: number;
  maxPoints: number;
}

export interface PromptAnalysisResult {
  score: number;
  label: 'Needs Improvement' | 'Good Start' | 'Strong Prompt' | 'Excellent Prompt';
  checklist: QualityChecklistItem[];
  suggestions: string[];
}

export interface SavedPrompt {
  id: string;
  title: string;
  category: PromptCategory;
  prompt: string;
  score: number;
  savedAt: string;
  source: 'Generator' | 'Prompt Lab' | 'Template';
}

export interface PromptTemplateItem {
  id: string;
  title: string;
  category: 'Education' | 'Coding' | 'Business' | 'Writing';
  description: string;
  promptPreview: string;
  iconName: 'GraduationCap' | 'Code2' | 'FileText' | 'Briefcase' | 'Presentation';
  labPrefill: LabFormValues;
}
