# NJ Road Trips Controls

A standalone React 18–19 library based on the `components` page of NJ Road Trips. It has no dependency on `nj-road-trips-ui` or Tailwind. This release covers the four sets below; it does not package the wireframes or the other component sets.

```sh
npm install ./nj-road-trips-controls-0.1.0.tgz
```

```tsx
import { Button, ToggleButton, Checkbox, Rating } from 'nj-road-trips-controls'
import 'nj-road-trips-controls/styles.css'
```

| Component | API |
| --- | --- |
| `Button` | `size="large"` or `"small"`, `tone="accent"` or `"neutral"`, and standard button props. Pass your own label as children. |
| `ToggleButton` | Pass `pressed` and `onPressedChange`. Override `pressedLabel` and `unpressedLabel` if needed. The parent owns the state. |
| `Checkbox` | Supply `label` for the accessible name. Use native props, including `name`, `checked` with `onChange`, or `defaultChecked`. |
| `Rating` | Pass `level="easy"`, `"moderate"`, or `"difficult"`. This is a read-only difficulty badge, not a rating input. |

Checkmark artwork is bundled. Inter Regular loads from the font URL in the stylesheet and falls back to sans-serif if unavailable. To customize styles, set `--njrtc-font-family`, `--njrtc-button-accent`, `--njrtc-button-neutral`, `--njrtc-toggle-neutral`, or `--njrtc-focus` on an ancestor. These are the package's CSS hooks.

From the repository root, run `pnpm pack:controls` to rebuild the `.tgz` in `public/`.
