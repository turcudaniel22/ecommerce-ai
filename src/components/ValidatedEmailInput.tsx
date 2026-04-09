import { useCallback, useState } from 'react'

type ValidatedEmailInputProps = {
  value: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  id?: string
  name?: string
  onBlur?: () => void
  hideLabel?: boolean
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ValidatedEmailInput({
  value,
  onChange,
  label = 'Email Address',
  placeholder = 'you@example.com',
  required = false,
  disabled = false,
  id,
  name,
  onBlur,
  hideLabel = false
}: ValidatedEmailInputProps) {
  const [touched, setTouched] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validate = useCallback(
    (nextValue: string) => {
      if (!nextValue) return required ? 'Email is required.' : null
      return EMAIL_PATTERN.test(nextValue) ? null : 'Enter a valid email address.'
    },
    [required]
  )

  const handleBlur = () => {
    setTouched(true)
    setError(validate(value))
    onBlur?.()
  }

  const handleChange = (nextValue: string) => {
    onChange(nextValue)
    if (touched) {
      setError(validate(nextValue))
    }
  }

  const hasError = touched && !!error

  return (
    <>
      {!hideLabel && <label htmlFor={id || name || 'email'}>{label}</label>}
      <input
        id={id || name || 'email'}
        name={name}
        required={required}
        type="email"
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        disabled={disabled}
        aria-invalid={hasError}
      />
      {hasError && (
        <span style={{ color: '#b00020', fontSize: '11px', marginTop: '8px', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {error}
        </span>
      )}
    </>
  )
}

export default ValidatedEmailInput
