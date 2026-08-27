export const SKILL_LEVELS = ['beginner', 'intermediate', 'advanced'] as const

export type SkillLevel = (typeof SKILL_LEVELS)[number]

export type CareerSettings = {
  careerGoal: string
  skillLevel: SkillLevel | ''
  interest: string
}

export const EMPTY_CAREER_SETTINGS: CareerSettings = {
  careerGoal: '',
  skillLevel: '',
  interest: '',
}
