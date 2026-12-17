import { useState, type ComponentPropsWithoutRef } from 'react'
import checkmark from './assets/971bc9270dc97a31.svg'

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children' | 'role' | 'aria-label'> {
  /** Accessible name for the standalone mark shown in the design. */
  label: string
}

export default function Checkbox({ label, className, ...props }: CheckboxProps) {
  const [missingArtwork, setMissingArtwork] = useState(false)

  return (
    <label className={['njrtc-checkbox', className].filter(Boolean).join(' ')}>
      <input {...props} type="checkbox" aria-label={label} />
      <span className="njrtc-checkbox__face" aria-hidden="true">
        {missingArtwork ? <span className="njrtc-checkbox__fallback">✓</span> : (
          <img src={checkmark} width={76} height={61.0711} alt="" onError={() => setMissingArtwork(true)} />
        )}
      </span>
    </label>
  )
}
