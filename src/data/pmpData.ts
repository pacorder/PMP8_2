import { BookOpen, CheckCircle2, Trophy, Zap, Target, Users, Shield, Layout, Settings, Rocket, HelpCircle, Lightbulb } from 'lucide-react';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface StudyTopic {
  id: string;
  title: string;
  icon: any;
  content: string;
  tips: string[];
}

export const STUDY_TOPICS: StudyTopic[] = [
  {
    id: 'principles',
    title: 'Project Management Principles',
    icon: Shield,
    content: 'The 12 principles of project management provide guidance for the behavior of people involved in projects. They are not prescriptive but rather serve as a foundation for decision-making.',
    tips: [
      'Focus on Stewardship: Be responsible, respectful, and caring.',
      'Create a Collaborative Team Environment: Build a culture of trust and transparency.',
      'Effectively Engage with Stakeholders: Understand their needs and influence.'
    ]
  },
  {
    id: 'domains',
    title: 'Performance Domains',
    icon: Layout,
    content: 'The 8 performance domains represent a group of related activities that are critical for the effective delivery of project outcomes.',
    tips: [
      'Stakeholder Domain: Focus on productive relationships.',
      'Team Domain: Focus on leadership and high performance.',
      'Development Approach and Life Cycle: Choose the right path (Predictive, Hybrid, or Adaptive).'
    ]
  },
  {
    id: 'agile',
    title: 'Agile & Hybrid Methodologies',
    icon: Zap,
    content: 'Modern PMP exams focus heavily on adaptive environments. Understanding the Scrum framework, Kanban, and how to blend them with traditional methods is key.',
    tips: [
      'Embrace Change: Agile is about responding to change over following a plan.',
      'Value Delivery: Focus on delivering value early and often.',
      'Empowered Teams: Let the team decide how to do the work.'
    ]
  }
];

export const PRACTICE_EXAM: Question[] = [
  {
    id: 'q1',
    text: 'A project manager is leading a hybrid project. During a sprint review, a key stakeholder expresses dissatisfaction with the current progress. What should the project manager do first?',
    options: [
      'Update the issue log and escalate to the project sponsor.',
      'Review the stakeholder engagement plan and schedule a private meeting.',
      'Explain that agile projects have flexible scope and continue as planned.',
      'Immediately change the sprint backlog to include the stakeholder\'s requests.'
    ],
    correctAnswer: 1,
    explanation: 'The first step is to understand the stakeholder\'s concerns and review the engagement strategy. Communication and relationship management are prioritized in PMBOK 8.'
  },
  {
    id: 'q2',
    text: 'Which project management principle emphasizes the importance of being responsible, respectful, and caring while performing project activities?',
    options: [
      'Focus on Value',
      'Stewardship',
      'Systems Thinking',
      'Complexity'
    ],
    correctAnswer: 1,
    explanation: 'Stewardship is the principle that encompasses being a responsible, respectful, and caring manager of the resources entrusted to you.'
  },
  {
    id: 'q3',
    text: 'In an adaptive environment, who is primarily responsible for prioritizing the product backlog?',
    options: [
      'Project Manager',
      'Scrum Master',
      'Product Owner',
      'Development Team'
    ],
    correctAnswer: 2,
    explanation: 'The Product Owner is responsible for maximizing the value of the product and managing the product backlog.'
  }
];
