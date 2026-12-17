import type { ComponentPropsWithoutRef } from 'react'

const labels = { easy: 'Easy', moderate: 'Moderate', difficult: 'Difficult' } as const

export interface RatingProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  level: keyof typeof labels
}

export default function Rating({ level, className, ...props }: RatingProps) {
  return <span {...props} data-level={level} className={['njrtc-rating', className].filter(Boolean).join(' ')}>{labels[level]}</span>
}
