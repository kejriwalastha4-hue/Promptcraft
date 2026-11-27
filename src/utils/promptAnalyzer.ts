import { PromptAnalysisResult, QualityChecklistItem } from '../types/prompt';

export function analyzePrompt(promptText: string): PromptAnalysisResult {
  const text = promptText.trim();
  const lower = text.toLowerCase();
  const wordCount = text ? text.split(/\s+/).length : 0;

  // 1. Role Check (15 pts)
  const hasRole =
    /\b(act as|you are|as a|as an|role:|expert|professor|developer|consultant|writer|teacher|mentor|strategist|reviewer|advisor|instructor|tutor)\b/i.test(
      text
    );

  // 2. Clear Task Check (20 pts)
  const hasTask =
    wordCount >= 5 &&
    /\b(task:|explain|write|create|analyze|summarize|compare|design|generate|build|outline|list|describe|review|solve|draft|teach)\b/i.test(
      text
    );

  // 3. Context Check (15 pts)
  const hasContext =
    /\b(context:|background|designed for|frame the|tailor|craft the|about|regarding|related to|focused on|learning|scenario|purpose)\b/i.test(
      text
    ) || wordCount >= 22;

  // 4. Target Audience Check (15 pts)
  const hasAudience =
    /\b(student|beginner|professional|audience|candidate|reader|developer|user|team|learner|first-year|executive|general public|everyone)\b/i.test(
      text
    );

  // 5. Tone Check (10 pts)
  const hasTone =
    /\b(tone:|professional|friendly|creative|academic|casual|formal|conversational|simple english|simple language|engaging|scholarly|warm|objective|clear)\b/i.test(
      text
    );

  // 6. Output Format Check (15 pts)
  const hasOutputFormat =
    /\b(output format:|bullet|table|paragraph|step-by-step|numbered|headings|q&a|question and answer|outline|sections|markdown|json|list|conclusion|summary)\b/i.test(
      text
    );

  // 7. Specific Constraints / Examples Check (10 pts)
  const hasConstraints =
    /\b(constraints:|additional requirements:|include|avoid|limit|focus on|examples|practical|real-world|comments|definitions|causes|effects|requirements)\b/i.test(
      text
    ) && wordCount >= 18;

  const checklist: QualityChecklistItem[] = [
    {
      id: 'role',
      label: 'Role included',
      passed: hasRole,
      points: hasRole ? 15 : 0,
      maxPoints: 15,
    },
    {
      id: 'task',
      label: 'Task clearly defined',
      passed: hasTask,
      points: hasTask ? 20 : 0,
      maxPoints: 20,
    },
    {
      id: 'context',
      label: 'Context provided',
      passed: hasContext,
      points: hasContext ? 15 : 0,
      maxPoints: 15,
    },
    {
      id: 'audience',
      label: 'Target audience specified',
      passed: hasAudience,
      points: hasAudience ? 15 : 0,
      maxPoints: 15,
    },
    {
      id: 'tone',
      label: 'Tone guidance set',
      passed: hasTone,
      points: hasTone ? 10 : 0,
      maxPoints: 10,
    },
    {
      id: 'format',
      label: 'Output format specified',
      passed: hasOutputFormat,
      points: hasOutputFormat ? 15 : 0,
      maxPoints: 15,
    },
    {
      id: 'constraints',
      label: 'Specific instructions & constraints',
      passed: hasConstraints,
      points: hasConstraints ? 10 : 0,
      maxPoints: 10,
    },
  ];

  // Calculate raw score; add slight granularity if very short
  let score = checklist.reduce((sum, item) => sum + item.points, 0);
  if (!hasTask && wordCount >= 2) {
    score = Math.min(100, score + 10);
  }
  if (lower.includes('additional requirements:') && score < 100) {
    score = Math.min(100, score + 5);
  }

  let label: PromptAnalysisResult['label'] = 'Needs Improvement';
  if (score >= 90) {
    label = 'Excellent Prompt';
  } else if (score >= 70) {
    label = 'Strong Prompt';
  } else if (score >= 40) {
    label = 'Good Start';
  }

  const suggestions: string[] = [];
  if (!hasRole) {
    suggestions.push('Assign an AI role (for example, "Act as a computer science professor") to anchor expertise.');
  }
  if (!hasTask) {
    suggestions.push('Start with a clear action verb describing exactly what the AI should produce.');
  }
  if (!hasContext) {
    suggestions.push('Add background context explaining why you need the output or how it will be used.');
  }
  if (!hasAudience) {
    suggestions.push('Add a target audience (e.g., beginner, college student) to make the response more relevant.');
  }
  if (!hasTone) {
    suggestions.push('Define the desired tone such as professional, friendly, or academic.');
  }
  if (!hasOutputFormat) {
    suggestions.push('Specify the expected output format (e.g., bullet points, table, or step-by-step).');
  }
  if (!hasConstraints) {
    suggestions.push('Include constraints like practical examples, word limits, or topics to avoid.');
  }

  if (suggestions.length === 0) {
    suggestions.push('All core prompt engineering components are present. Ready to use in any AI tool.');
  }

  return {
    score,
    label,
    checklist,
    suggestions,
  };
}
