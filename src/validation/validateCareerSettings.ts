import {
  CAREER_GOAL_MAX_LENGTH,
  INTEREST_MAX_LENGTH,
  isSkillLevel,
  type CareerSettingsFormValues,
} from '../types/careerSettings'

export type CareerSettingsFieldErrors = {
  careerGoal?: string
  skillLevel?: string
  interest?: string
}

export function validateCareerSettings(
  values: CareerSettingsFormValues,
): CareerSettingsFieldErrors {
  const errors: CareerSettingsFieldErrors = {}
  const careerGoal = values.careerGoal.trim()
  const interest = values.interest.trim()

  if (!careerGoal) {
    errors.careerGoal = 'Enter a career goal.'
  } else if (careerGoal.length > CAREER_GOAL_MAX_LENGTH) {
    errors.careerGoal = `Keep your career goal to ${CAREER_GOAL_MAX_LENGTH} characters or fewer.`
  }

  if (!isSkillLevel(values.skillLevel)) {
    errors.skillLevel = 'Choose your current skill level.'
  }

  if (!interest) {
    errors.interest = 'Enter at least one career or technical interest.'
  } else if (interest.length > INTEREST_MAX_LENGTH) {
    errors.interest = `Keep your interest to ${INTEREST_MAX_LENGTH} characters or fewer.`
  }

  return errors
}

export function hasCareerSettingsErrors(
  errors: CareerSettingsFieldErrors,
): boolean {
  return Boolean(errors.careerGoal || errors.skillLevel || errors.interest)
}
