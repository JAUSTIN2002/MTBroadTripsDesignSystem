import type { ComponentPropsWithoutRef } from 'react'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  size?: 'large' | 'small'
  tone?: 'accent' | 'neutral'
}

export default function Button({ size = 'large', tone = 'neutral', className, children, type = 'button', ...props }: ButtonProps) {
  return (
    <button {...props} type={type} data-size={size} data-tone={tone} className={['njrtc-button', className].filter(Boolean).join(' ')}>
      {children ?? (size === 'small' || tone === 'neutral' ? 'Uncommit' : 'Commit')}
    </button>
  )
}

export interface ToggleButtonProps extends Omit<ButtonProps, 'tone' | 'size' | 'onClick' | 'aria-pressed' | 'children'> {
  pressed: boolean
  onPressedChange: (pressed: boolean) => void
  pressedLabel?: string
  unpressedLabel?: string
}

export function ToggleButton({
  pressed,
  onPressedChange,
  pressedLabel = 'Commit',
  unpressedLabel = 'Uncommit',
  'aria-label': accessibleLabel = `${pressedLabel} / ${unpressedLabel}`,
  className,
  ...props
}: ToggleButtonProps) {
  return (
    <Button
      {...props}
      className={['njrtc-toggle-button', className].filter(Boolean).join(' ')}
      tone={pressed ? 'accent' : 'neutral'}
      aria-label={accessibleLabel}
      aria-pressed={pressed}
      onClick={() => onPressedChange(!pressed)}
    >
      {pressed ? pressedLabel : unpressedLabel}
    </Button>
  )
}
