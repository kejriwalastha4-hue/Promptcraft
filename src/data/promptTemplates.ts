import { PromptTemplateItem } from '../types/prompt';

export const PROMPT_TEMPLATES: PromptTemplateItem[] = [
  {
    id: 'student-study-prompt',
    title: 'Student Study Prompt',
    category: 'Education',
    description:
      'Break down complex academic topics with clear definitions, relatable examples, and key exam takeaways.',
    promptPreview:
      'Act as a college professor. Explain [topic] in simple English with examples and important exam points.',
    iconName: 'GraduationCap',
    labPrefill: {
      role: 'Act as a college professor',
      task: 'Explain [topic] clearly and thoroughly',
      context: 'This explanation is for a college student preparing for upcoming exams.',
      constraints: 'Use simple English, include practical examples, and highlight important exam points.',
      tone: 'Academic',
      outputFormat: 'Bullet Points',
    },
  },
  {
    id: 'coding-prompt',
    title: 'Coding Prompt',
    category: 'Coding',
    description:
      'Generate clean, well-commented code along with a walkthrough of the logic and instructions to run it.',
    promptPreview:
      'Act as a senior software developer. Write code for [task] using [programming language]. Explain the logic, include comments, and provide an example of how to run it.',
    iconName: 'Code2',
    labPrefill: {
      role: 'Act as a senior software developer',
      task: 'Write clean code for [task] using [programming language]',
      context: 'The code will be studied by a learner who needs to understand both implementation and execution.',
      constraints: 'Explain the core logic, include inline comments, and provide an example of how to run it.',
      tone: 'Professional',
      outputFormat: 'Step-by-Step',
    },
  },
  {
    id: 'resume-prompt',
    title: 'Resume Prompt',
    category: 'Writing',
    description:
      'Craft an impactful, recruiter-ready resume summary highlighting measurable skills and career direction.',
    promptPreview:
      'Act as a professional resume writer. Create a resume summary for a candidate with experience in [field]. Highlight relevant skills, achievements, and career goals.',
    iconName: 'FileText',
    labPrefill: {
      role: 'Act as a professional resume writer',
      task: 'Create a compelling resume summary for a candidate with experience in [field]',
      context: 'The candidate is applying for competitive roles and needs an ATS-friendly summary.',
      constraints: 'Highlight relevant skills, measurable achievements, and clear career goals in under 120 words.',
      tone: 'Professional',
      outputFormat: 'Paragraph',
    },
  },
  {
    id: 'business-idea-prompt',
    title: 'Business Idea Prompt',
    category: 'Business',
    description:
      'Evaluate a startup concept across audience fit, market opportunity, revenue model, risks, and next steps.',
    promptPreview:
      'Act as a startup consultant. Analyze a business idea related to [industry]. Include the target audience, market opportunity, revenue model, challenges, and practical recommendations.',
    iconName: 'Briefcase',
    labPrefill: {
      role: 'Act as a startup consultant',
      task: 'Analyze a business idea related to [industry]',
      context: 'An early-stage founder wants an objective feasibility assessment before building an MVP.',
      constraints: 'Include target audience, market opportunity, revenue model, key challenges, and practical recommendations.',
      tone: 'Professional',
      outputFormat: 'Bullet Points',
    },
  },
  {
    id: 'presentation-prompt',
    title: 'Presentation Prompt',
    category: 'Education',
    description:
      'Structure a crisp, engaging slide deck outline complete with slide titles, bullet points, intro, and conclusion.',
    promptPreview:
      'Act as a presentation expert. Create a presentation outline on [topic] with slide titles, concise bullet points, an introduction, and a conclusion.',
    iconName: 'Presentation',
    labPrefill: {
      role: 'Act as a presentation expert',
      task: 'Create a structured presentation outline on [topic]',
      context: 'The deck is for a live 10-minute college or professional presentation.',
      constraints: 'Include slide titles, concise bullet points per slide, an engaging introduction, and a strong conclusion.',
      tone: 'Friendly',
      outputFormat: 'Step-by-Step',
    },
  },
];
