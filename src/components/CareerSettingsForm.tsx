import { useId, useState, type FormEvent } from 'react'
import {
  EMPTY_CAREER_SETTINGS,
  SKILL_LEVELS,
  type CareerSettings,
  type SkillLevel,
} from '../types/careerSettings'
import './CareerSettingsForm.css'

type FieldErrors = Partial<Record<keyof CareerSettings, string>>

const SKILL_LEVEL_LABELS: Record<SkillLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

function validate(values: CareerSettings): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.careerGoal.trim()) {
    errors.careerGoal = 'Enter a career goal.'
  }

  if (!values.skillLevel) {
    errors.skillLevel = 'Choose your current skill level.'
  }

  if (!values.interest.trim()) {
    errors.interest = 'Enter an interest.'
  }

  return errors
}

type CareerSettingsFormProps = {
  initialSettings?: CareerSettings
  onSave?: (settings: CareerSettings) => void
}

export function CareerSettingsForm({
  initialSettings = EMPTY_CAREER_SETTINGS,
  onSave,
}: CareerSettingsFormProps) {
  const formId = useId()
  const [values, setValues] = useState<CareerSettings>(initialSettings)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [savedSettings, setSavedSettings] = useState<CareerSettings | null>(
    null,
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const settings: CareerSettings = {
      careerGoal: values.careerGoal.trim(),
      skillLevel: values.skillLevel,
      interest: values.interest.trim(),
    }

    setSavedSettings(settings)
    onSave?.(settings)
  }

  const careerGoalId = `${formId}-career-goal`
  const careerGoalErrorId = `${formId}-career-goal-error`
  const skillLevelErrorId = `${formId}-skill-level-error`
  const interestId = `${formId}-interest`
  const interestErrorId = `${formId}-interest-error`

  return (
    <form className="career-settings-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={careerGoalId}>Career goal</label>
        <input
          id={careerGoalId}
          name="careerGoal"
          type="text"
          autoComplete="off"
          value={values.careerGoal}
          onChange={(event) => {
            setValues((current) => ({
              ...current,
              careerGoal: event.target.value,
            }))
          }}
          aria-invalid={Boolean(errors.careerGoal)}
          aria-describedby={errors.careerGoal ? careerGoalErrorId : undefined}
          placeholder="e.g. Become a frontend engineer"
        />
        {errors.careerGoal ? (
          <p id={careerGoalErrorId} className="field-error" role="alert">
            {errors.careerGoal}
          </p>
        ) : null}
      </div>

      <fieldset
        className="field"
        aria-invalid={Boolean(errors.skillLevel)}
        aria-describedby={errors.skillLevel ? skillLevelErrorId : undefined}
      >
        <legend>Current skill level</legend>
        <div className="skill-options">
          {SKILL_LEVELS.map((level) => {
            const optionId = `${formId}-skill-${level}`
            return (
              <label key={level} htmlFor={optionId} className="skill-option">
                <input
                  id={optionId}
                  type="radio"
                  name="skillLevel"
                  value={level}
                  checked={values.skillLevel === level}
                  onChange={() => {
                    setValues((current) => ({
                      ...current,
                      skillLevel: level,
                    }))
                  }}
                />
                {SKILL_LEVEL_LABELS[level]}
              </label>
            )
          })}
        </div>
        {errors.skillLevel ? (
          <p id={skillLevelErrorId} className="field-error" role="alert">
            {errors.skillLevel}
          </p>
        ) : null}
      </fieldset>

      <div className="field">
        <label htmlFor={interestId}>Interest</label>
        <input
          id={interestId}
          name="interest"
          type="text"
          autoComplete="off"
          value={values.interest}
          onChange={(event) => {
            setValues((current) => ({
              ...current,
              interest: event.target.value,
            }))
          }}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? interestErrorId : undefined}
          placeholder="e.g. Web accessibility"
        />
        {errors.interest ? (
          <p id={interestErrorId} className="field-error" role="alert">
            {errors.interest}
          </p>
        ) : null}
      </div>

      <button type="submit" className="save-button">
        Save career settings
      </button>

      {savedSettings ? (
        <p className="save-confirmation" role="status">
          Saved: {savedSettings.careerGoal} ·{' '}
          {SKILL_LEVEL_LABELS[savedSettings.skillLevel as SkillLevel]} ·{' '}
          {savedSettings.interest}
        </p>
      ) : null}
    </form>
  )
}
