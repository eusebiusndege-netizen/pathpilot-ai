import { describe, expect, it } from 'vitest'
import {
  CAREER_GOAL_MAX_LENGTH,
  EMPTY_CAREER_SETTINGS,
  INTEREST_MAX_LENGTH,
} from '../types/careerSettings'
import { validateCareerSettings } from './validateCareerSettings'

describe('validateCareerSettings', () => {
  it('rejects an empty form', () => {
    expect(validateCareerSettings(EMPTY_CAREER_SETTINGS)).toEqual({
      careerGoal: 'Enter a career goal.',
      skillLevel: 'Choose your current skill level.',
      interest: 'Enter at least one career or technical interest.',
    })
  })

  it('rejects whitespace-only goal and interest', () => {
    expect(
      validateCareerSettings({
        careerGoal: '   ',
        skillLevel: 'beginner',
        interest: '\n\t',
      }),
    ).toEqual({
      careerGoal: 'Enter a career goal.',
      interest: 'Enter at least one career or technical interest.',
    })
  })

  it('rejects values over the maximum length after trimming', () => {
    expect(
      validateCareerSettings({
        careerGoal: 'a'.repeat(CAREER_GOAL_MAX_LENGTH + 1),
        skillLevel: 'beginner',
        interest: 'b'.repeat(INTEREST_MAX_LENGTH + 1),
      }),
    ).toEqual({
      careerGoal: `Keep your career goal to ${CAREER_GOAL_MAX_LENGTH} characters or fewer.`,
      interest: `Keep your interest to ${INTEREST_MAX_LENGTH} characters or fewer.`,
    })
  })

  it('accepts trimmed valid values', () => {
    expect(
      validateCareerSettings({
        careerGoal: '  Frontend engineer  ',
        skillLevel: 'intermediate',
        interest: '  React  ',
      }),
    ).toEqual({})
  })
})
