import { useId, useRef, useState, type FormEvent } from 'react'
import {
  CAREER_GOAL_MAX_LENGTH,
  EMPTY_CAREER_SETTINGS,
  INTEREST_MAX_LENGTH,
  SKILL_LEVEL_LABELS,
  SKILL_LEVELS,
  isSkillLevel,
  type CareerSettings,
  type CareerSettingsFormValues,
} from '../types/careerSettings'
import {
  hasCareerSettingsErrors,
  validateCareerSettings,
  type CareerSettingsFieldErrors,
} from '../validation/validateCareerSettings'
import './CareerSettingsForm.css'

type CareerSettingsFormProps = {
  initialSettings?: CareerSettingsFormValues
  onSave?: (settings: CareerSettings) => void
}

export function CareerSettingsForm({
  initialSettings = EMPTY_CAREER_SETTINGS,
  onSave,
}: CareerSettingsFormProps) {
  const formId = useId()
  const careerGoalRef = useRef<HTMLInputElement>(null)
  const firstSkillRef = useRef<HTMLInputElement>(null)
  const interestRef = useRef<HTMLInputElement>(null)

  const [values, setValues] = useState<CareerSettingsFormValues>(initialSettings)
  const [errors, setErrors] = useState<CareerSettingsFieldErrors>({})
  const [showErrors, setShowErrors] = useState(false)
  const [savedSettings, setSavedSettings] = useState<CareerSettings | null>(null)

  const careerGoalId = `${formId}-career-goal`
  const careerGoalErrorId = `${formId}-career-goal-error`
  const skillLevelErrorId = `${formId}-skill-level-error`
  const interestId = `${formId}-interest`
  const interestErrorId = `${formId}-interest-error`

  function updateValues(nextValues: CareerSettingsFormValues) {
    setValues(nextValues)

    if (showErrors) {
      setErrors(validateCareerSettings(nextValues))
    }
  }

  function focusFirstInvalidField(nextErrors: CareerSettingsFieldErrors) {
    if (nextErrors.careerGoal) {
      careerGoalRef.current?.focus()
      return
    }

    if (nextErrors.skillLevel) {
      firstSkillRef.current?.focus()
      return
    }

    if (nextErrors.interest) {
      interestRef.current?.focus()
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateCareerSettings(values)
    setShowErrors(true)
    setErrors(nextErrors)

    if (hasCareerSettingsErrors(nextErrors)) {
      setSavedSettings(null)
      focusFirstInvalidField(nextErrors)
      return
    }

    if (!isSkillLevel(values.skillLevel)) {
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

  const visibleErrors = showErrors ? errors : {}
  const skillLevelInvalid = Boolean(visibleErrors.skillLevel)

  return (
    <form className="career-settings-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={careerGoalId}>
          Career goal
          <RequiredMarker />
        </label>
        <input
          ref={careerGoalRef}
          id={careerGoalId}
          name="careerGoal"
          type="text"
          autoComplete="off"
          required
          aria-required="true"
          maxLength={CAREER_GOAL_MAX_LENGTH}
          value={values.careerGoal}
          onChange={(event) => {
            updateValues({
              ...values,
              careerGoal: event.target.value,
            })
          }}
          aria-invalid={Boolean(visibleErrors.careerGoal)}
          aria-describedby={
            visibleErrors.careerGoal ? careerGoalErrorId : undefined
          }
          placeholder="e.g. Become a frontend engineer"
        />
        {visibleErrors.careerGoal ? (
          <p id={careerGoalErrorId} className="field-error">
            {visibleErrors.careerGoal}
          </p>
        ) : null}
      </div>

      <fieldset
        className="field"
        aria-required="true"
        aria-invalid={skillLevelInvalid}
        aria-describedby={skillLevelInvalid ? skillLevelErrorId : undefined}
      >
        <legend>
          Current skill level
          <RequiredMarker />
        </legend>
        <div className="skill-options">
          {SKILL_LEVELS.map((level, index) => {
            const optionId = `${formId}-skill-${level}`
            return (
              <label key={level} htmlFor={optionId} className="skill-option">
                <input
                  ref={index === 0 ? firstSkillRef : undefined}
                  id={optionId}
                  type="radio"
                  name="skillLevel"
                  value={level}
                  required={index === 0}
                  checked={values.skillLevel === level}
                  aria-invalid={skillLevelInvalid}
                  aria-describedby={
                    skillLevelInvalid ? skillLevelErrorId : undefined
                  }
                  onChange={() => {
                    updateValues({
                      ...values,
                      skillLevel: level,
                    })
                  }}
                />
                {SKILL_LEVEL_LABELS[level]}
              </label>
            )
          })}
        </div>
        {visibleErrors.skillLevel ? (
          <p id={skillLevelErrorId} className="field-error">
            {visibleErrors.skillLevel}
          </p>
        ) : null}
      </fieldset>

      <div className="field">
        <label htmlFor={interestId}>
          Interest
          <RequiredMarker />
        </label>
        <input
          ref={interestRef}
          id={interestId}
          name="interest"
          type="text"
          autoComplete="off"
          required
          aria-required="true"
          maxLength={INTEREST_MAX_LENGTH}
          value={values.interest}
          onChange={(event) => {
            updateValues({
              ...values,
              interest: event.target.value,
            })
          }}
          aria-invalid={Boolean(visibleErrors.interest)}
          aria-describedby={
            visibleErrors.interest ? interestErrorId : undefined
          }
          placeholder="e.g. Web accessibility"
        />
        {visibleErrors.interest ? (
          <p id={interestErrorId} className="field-error">
            {visibleErrors.interest}
          </p>
        ) : null}
      </div>

      <button type="submit" className="save-button">
        Save career settings
      </button>

      {savedSettings ? (
        <p className="save-confirmation" role="status">
          Settings saved. Goal: {savedSettings.careerGoal}. Skill level:{' '}
          {SKILL_LEVEL_LABELS[savedSettings.skillLevel]}. Interest:{' '}
          {savedSettings.interest}.
        </p>
      ) : null}
    </form>
  )
}

function RequiredMarker() {
  return (
    <>
      <span className="required-marker" aria-hidden="true">
        {' '}
        *
      </span>
      <span className="visually-hidden"> (required)</span>
    </>
  )
}
