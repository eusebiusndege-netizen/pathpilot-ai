import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { CareerSettingsForm } from './CareerSettingsForm'

async function submitForm() {
  await userEvent.click(
    screen.getByRole('button', { name: /save career settings/i }),
  )
}

describe('CareerSettingsForm', () => {
  it('does not save an empty submission and shows field errors', async () => {
    render(<CareerSettingsForm />)

    await submitForm()

    expect(screen.getByText('Enter a career goal.')).toBeInTheDocument()
    expect(
      screen.getByText('Choose your current skill level.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Enter at least one career or technical interest.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByLabelText(/career goal/i)).toHaveFocus()
  })

  it('rejects whitespace-only goal and interest', async () => {
    render(<CareerSettingsForm />)

    await userEvent.type(screen.getByLabelText(/career goal/i), '   ')
    await userEvent.click(screen.getByLabelText(/intermediate/i))
    await userEvent.type(screen.getByLabelText(/interest/i), '   ')
    await submitForm()

    expect(screen.getByText('Enter a career goal.')).toBeInTheDocument()
    expect(
      screen.getByText('Enter at least one career or technical interest.'),
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Choose your current skill level.'),
    ).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('requires a skill level when goal and interest are provided', async () => {
    render(<CareerSettingsForm />)

    await userEvent.type(
      screen.getByLabelText(/career goal/i),
      'Become a frontend engineer',
    )
    await userEvent.type(screen.getByLabelText(/interest/i), 'Accessibility')
    await submitForm()

    expect(
      screen.getByText('Choose your current skill level.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByLabelText(/beginner/i)).toHaveFocus()
  })

  it('clears a previous success message when a later submission is invalid', async () => {
    render(<CareerSettingsForm />)

    await userEvent.type(
      screen.getByLabelText(/career goal/i),
      'Become a frontend engineer',
    )
    await userEvent.click(screen.getByLabelText(/beginner/i))
    await userEvent.type(screen.getByLabelText(/interest/i), 'Accessibility')
    await submitForm()

    expect(screen.getByRole('status')).toHaveTextContent(/settings saved/i)

    await userEvent.clear(screen.getByLabelText(/career goal/i))
    await submitForm()

    expect(screen.getByText('Enter a career goal.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows a success status after a valid submission', async () => {
    render(<CareerSettingsForm />)

    await userEvent.type(
      screen.getByLabelText(/career goal/i),
      'Become a frontend engineer',
    )
    await userEvent.click(screen.getByLabelText(/advanced/i))
    await userEvent.type(screen.getByLabelText(/interest/i), 'TypeScript')
    await submitForm()

    expect(screen.getByRole('status')).toHaveTextContent(
      'Settings saved. Goal: Become a frontend engineer. Skill level: Advanced. Interest: TypeScript.',
    )
  })
})
