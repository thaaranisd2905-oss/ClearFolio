import {AccentId, BuilderData} from '../types/builder';
import {DEFAULT_SECTION_ORDER, ROLE_TEMPLATES} from './roleTemplates';

export interface AccentOption {
  id: AccentId;
  label: string;
  hex: string;
  hoverHex: string;
  darkHex: string;
}

export const PORTFOLIO_ACCENTS: AccentOption[] = [
  {
    id: 'cobalt',
    label: 'Cobalt',
    hex: '#1D4ED8',
    hoverHex: '#1E40AF',
    darkHex: '#60A5FA',
  },
  {
    id: 'graphite',
    label: 'Graphite',
    hex: '#18181B',
    hoverHex: '#27272A',
    darkHex: '#E4E4E7',
  },
  {
    id: 'forest',
    label: 'Pine',
    hex: '#166534',
    hoverHex: '#14532D',
    darkHex: '#4ADE80',
  },
  {
    id: 'cinnabar',
    label: 'Crimson',
    hex: '#9F1239',
    hoverHex: '#881337',
    darkHex: '#FB7185',
  },
];

export const EMPTY_BUILDER_DATA: BuilderData = {
  basics: {
    fullName: '',
    targetTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    github: '',
    summary: '',
    photoUrl: '',
  },
  skills: [],
  experience: [],
  projects: [],
  education: [],
  certifications: [],
  jobDescription: '',
  portfolioAccent: 'cobalt',
  portfolioLayout: 'editorial',
  resumeFont: 'sans',
  resumeDensity: 'standard',
  sectionOrder: DEFAULT_SECTION_ORDER,
};

export const SAMPLE_BUILDER_DATA: BuilderData = ROLE_TEMPLATES[0].data;
