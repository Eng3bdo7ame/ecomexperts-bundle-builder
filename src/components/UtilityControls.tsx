import { Languages, Moon, Sun } from 'lucide-react'
import Button from './ui/Button'

export type ThemeMode = 'light' | 'dark'
export type Direction = 'ltr' | 'rtl'

interface Props {
  theme: ThemeMode
  dir: Direction
  onToggleTheme: () => void
  onToggleDir: () => void
}

export default function UtilityControls({
  theme,
  dir,
  onToggleTheme,
  onToggleDir,
}: Props) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggleDir}
        aria-label={dir === 'rtl' ? 'Switch layout to left-to-right' : 'Switch layout to right-to-left'}
      >
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{dir === 'rtl' ? 'LTR' : 'RTL'}</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? (
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
      </Button>
    </div>
  )
}
