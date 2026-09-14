export const SKILL_LEVELS = ['beginner', 'intermediate', 'advanced'] as const

export type SkillLevel = (typeof SKILL_LEVELS)[number]

export const CAREER_GOAL_MAX_LENGTH = 120
export const INTEREST_MAX_LENGTH = 80

export type CareerSettingsFormValues = {
  careerGoal: string
  skillLevel: SkillLevel | ''
  interest: string
}

export type CareerSettings = {
  careerGoal: string
  skillLevel: SkillLevel
  interest: string
}

export const EMPTY_CAREER_SETTINGS: CareerSettingsFormValues = {
  careerGoal: '',
  skillLevel: '',
  interest: '',
}

export const SKILL_LEVEL_LABELS: Record<SkillLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

export function isSkillLevel(value: string): value is SkillLevel {
  return (SKILL_LEVELS as readonly string[]).includes(value)
}
