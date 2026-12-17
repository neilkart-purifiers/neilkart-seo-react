import { MoonIcon, SunIcon } from './icons';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  return (
    <button className="tg" type="button" onClick={toggle} aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <MoonIcon className="mo" />
      <SunIcon className="su" />
    </button>
  );
}
