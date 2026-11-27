import {
  GeneratorFormValues,
  LabFormValues,
  PromptCategory,
  TargetAudience,
  DetailLevel,
  OutputFormat,
  PromptTone,
} from '../types/prompt';

const CATEGORY_ROLES: Record<PromptCategory, string[]> = {
  Education: [
    'computer science professor',
    'experienced academic mentor',
    'university lecturer',
    'patient subject-matter tutor',
  ],
  Coding: [
    'senior software developer',
    'programming instructor',
    'principal code reviewer',
    'staff software engineer',
  ],
  Business: [
    'business consultant',
    'marketing strategist',
    'startup advisor',
    'management strategist',
  ],
  'Content Writing': [
    'content strategist',
    'creative writer',
    'senior copywriter',
    'editorial storyteller',
  ],
};

function selectRoleForTask(category: PromptCategory, task: string, variantIndex = 0): string {
  const lower = task.toLowerCase();
  const roles = CATEGORY_ROLES[category];

  if (variantIndex === 0) {
    if (category === 'Education') {
      if (
        lower.includes('ai') ||
        lower.includes('artificial intelligence') ||
        lower.includes('algorithm') ||
        lower.includes('machine learning') ||
        lower.includes('deadlock') ||
        lower.includes('programming') ||
        lower.includes('software')
      ) {
        return 'computer science professor';
      }
      if (lower.includes('exam') || lower.includes('study') || lower.includes('quiz')) {
        return 'academic mentor';
      }
      return 'experienced university teacher';
    }

    if (category === 'Coding') {
      if (lower.includes('review') || lower.includes('bug') || lower.includes('refactor')) {
        return 'principal code reviewer';
      }
      if (lower.includes('learn') || lower.includes('teach') || lower.includes('explain')) {
        return 'programming instructor';
      }
      return 'senior software developer';
    }

    if (category === 'Business') {
      if (lower.includes('marketing') || lower.includes('brand') || lower.includes('campaign')) {
        return 'marketing strategist';
      }
      if (lower.includes('startup') || lower.includes('pitch') || lower.includes('mvp')) {
        return 'startup advisor';
      }
      return 'business consultant';
    }

    if (category === 'Content Writing') {
      if (lower.includes('ad') || lower.includes('landing') || lower.includes('copy')) {
        return 'senior copywriter';
      }
      if (lower.includes('story') || lower.includes('essay') || lower.includes('poem')) {
        return 'creative writer';
      }
      return 'content strategist';
    }
  }

  return roles[variantIndex % roles.length];
}

function getCategoryContext(category: PromptCategory, audience: TargetAudience): string {
  const audiencePhrase =
    audience === 'College Student'
      ? 'a college student'
      : audience === 'Beginner'
        ? 'a beginner with no prior background'
        : audience === 'Professional'
          ? 'a working professional'
          : 'a general audience';

  switch (category) {
    case 'Education':
      return `The response is designed for ${audiencePhrase} who wants clear conceptual understanding suitable for academic learning.`;
    case 'Coding':
      return `Frame the technical guidance for ${audiencePhrase}, ensuring clean logic, maintainable practices, and zero ambiguity.`;
    case 'Business':
      return `Tailor the strategic insights for ${audiencePhrase}, grounding recommendations in realistic market dynamics and actionable execution.`;
    case 'Content Writing':
      return `Craft the piece for ${audiencePhrase}, prioritizing clarity, strong narrative flow, and reader engagement from start to finish.`;
  }
}

function getToneInstruction(tone: PromptTone): string {
  switch (tone) {
    case 'Professional':
      return 'Use a professional, clear, and well-structured tone.';
    case 'Friendly':
      return 'Use a warm, encouraging, and approachable tone that feels conversational yet informative.';
    case 'Creative':
      return 'Use an imaginative, vivid, and engaging tone with memorable phrasing and fresh analogies.';
    case 'Academic':
      return 'Use a rigorous, scholarly, and objective tone with precise terminology.';
    case 'Casual':
      return 'Use a relaxed, everyday, jargon-free tone that is quick and pleasant to read.';
  }
}

function getDetailInstruction(detail: DetailLevel, category: PromptCategory): string {
  switch (detail) {
    case 'Short':
      return category === 'Coding'
        ? 'Keep the explanation concise and focus directly on the core solution.'
        : 'Provide a concise overview covering only the most essential points.';
    case 'Medium':
      return 'Provide a balanced level of detail that covers key ideas without unnecessary filler.';
    case 'Detailed':
      return category === 'Education'
        ? 'Provide a detailed explanation that includes clear definitions, important core concepts, and foundational takeaways.'
        : category === 'Coding'
          ? 'Provide a thorough explanation covering architecture, step-by-step logic, edge cases, and best practices.'
          : category === 'Business'
            ? 'Provide a comprehensive analysis covering opportunities, risks, key drivers, and prioritized action steps.'
            : 'Provide a rich, thorough treatment with strong supporting arguments, transitions, and a memorable conclusion.';
  }
}

function getFormatInstruction(format: OutputFormat): string {
  switch (format) {
    case 'Paragraph':
      return 'Organize the response into well-paced, readable paragraphs with clear topic sentences.';
    case 'Bullet Points':
      return 'Organize the response using clear section headings and scannable bullet points.';
    case 'Table':
      return 'Present the key information in a structured Markdown comparison table followed by a brief summary.';
    case 'Step-by-Step':
      return 'Organize the response as a numbered step-by-step guide in logical order.';
    case 'Question and Answer':
      return 'Structure the response in a clear Question and Answer (Q&A) format.';
  }
}

function getCategoryConstraint(category: PromptCategory, includeExamples: boolean): string {
  const examplesClause = includeExamples
    ? 'Include practical, real-world examples to illustrate each major point.'
    : 'Focus directly on core principles without lengthy side examples.';

  switch (category) {
    case 'Education':
      return `${examplesClause} Avoid unexplained jargon and make the explanation easy to follow.`;
    case 'Coding':
      return `${examplesClause} Include clean, well-commented code snippets and explain how to run or verify the output.`;
    case 'Business':
      return `${examplesClause} Keep recommendations practical, measurable, and focused on real-world outcomes.`;
    case 'Content Writing':
      return `${examplesClause} Maintain consistent voice, eliminate repetition, and end with a strong takeaway.`;
  }
}

function formatTaskSentence(task: string): string {
  const cleaned = task.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const withoutTrailingPeriod = cleaned.replace(/[.!?]+$/, '');
  return withoutTrailingPeriod.charAt(0).toUpperCase() + withoutTrailingPeriod.slice(1);
}

export function buildStructuredPrompt(
  values: GeneratorFormValues,
  variantIndex = 0
): string {
  const role = selectRoleForTask(values.category, values.task, variantIndex);
  const taskLine = formatTaskSentence(values.task);
  const audienceLabel =
    values.audience === 'College Student'
      ? 'a college student'
      : values.audience === 'Beginner'
        ? 'a beginner'
        : values.audience === 'Professional'
          ? 'a working professional'
          : 'a general audience';

  const sections: string[] = [
    `Act as a ${role}.`,
    `Task: ${taskLine} for ${audienceLabel}.`,
    `Context: ${getCategoryContext(values.category, values.audience)}`,
    `Tone & Depth: ${getToneInstruction(values.tone)} ${getDetailInstruction(values.detailLevel, values.category)}`,
    `Constraints: ${getCategoryConstraint(values.category, values.includeExamples)}`,
    `Output Format: ${getFormatInstruction(values.outputFormat)}`,
  ];

  const extra = values.additionalInstructions.trim();
  if (extra) {
    const normalizedExtra = extra.endsWith('.') || extra.endsWith('!') || extra.endsWith('?')
      ? extra
      : `${extra}.`;
    sections.push(`Additional Requirements: ${normalizedExtra}`);
  }

  return sections.join('\n\n');
}

export function buildLabPrompt(values: LabFormValues): string {
  const parts: string[] = [];

  const role = values.role.trim();
  const task = values.task.trim();
  const context = values.context.trim();
  const constraints = values.constraints.trim();

  if (role) {
    const formattedRole = role.toLowerCase().startsWith('act as')
      ? role
      : `Act as a ${role}`;
    parts.push(formattedRole.endsWith('.') ? formattedRole : `${formattedRole}.`);
  }

  if (task) {
    const formattedTask = formatTaskSentence(task);
    parts.push(`Task: ${formattedTask}.`);
  }

  if (context) {
    const formattedContext = context.endsWith('.') ? context : `${context}.`;
    parts.push(`Context: ${formattedContext}`);
  }

  if (constraints) {
    const formattedConstraints = constraints.endsWith('.') ? constraints : `${constraints}.`;
    parts.push(`Constraints: ${formattedConstraints}`);
  }

  parts.push(`Tone: ${getToneInstruction(values.tone)}`);
  parts.push(`Output Format: ${getFormatInstruction(values.outputFormat)}`);

  return parts.join('\n\n');
}
