import { useCallback, useState, type CSSProperties } from 'react'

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
  containerClassName?: string
  containerStyle?: CSSProperties
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ValidatedEmailInput({
  value,
  onChange,
  label = 'Email',
  placeholder = 'you@example.com',
  required = false,
  disabled = false,
  id,
  name,
  onBlur,
  hideLabel = false,
  containerClassName,
  containerStyle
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

  const blurredStyle = touched ? { color: '#4a4a4a', fontSize: '16px' } : undefined
  const hasError = touched && !!error

  return (
    <label className={containerClassName} style={containerStyle}>
      <span className={hideLabel ? 'sr-only' : undefined}>{label}</span>
      <input
        id={id}
        name={name}
        required={required}
        type="email"
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        disabled={disabled}
        style={blurredStyle}
        aria-invalid={hasError}
      />
      {hasError && (
        <span style={{ color: '#b00020', fontSize: '12px', marginTop: '6px', display: 'block' }}>
          {error}
        </span>
      )}
    </label>
  )
}

export default ValidatedEmailInput
