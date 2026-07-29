import {
  BookOpen,
  PenTool,
  FlaskConical,
  Users,
  NotebookPen,
  Lightbulb,
  Backpack,
  Sparkles,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react';
import { colorHex } from '../lib/colors';

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  PenTool,
  FlaskConical,
  Users,
  NotebookPen,
  Lightbulb,
  Backpack,
  Sparkles,
  HelpCircle,
};

interface PlaceholderArtProps {
  colorClass?: string;
  icon?: keyof typeof ICONS;
  alt?: string;
  className?: string;
}

/**
 * Illustrative stand-in used wherever real photography/artwork has not
 * been supplied yet. Intentionally simple so it reads as a placeholder,
 * not as a finished asset.
 */
export function PlaceholderArt({ colorClass = 'teal', icon = 'Sparkles', alt, className = '' }: PlaceholderArtProps) {
  const hex = colorHex(colorClass);
  const Icon = ICONS[icon];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(160deg, ${hex}26 0%, ${hex}12 100%)` }}
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    >
      <div
        className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full opacity-30"
        style={{ background: hex }}
      />
      <Icon size={40} strokeWidth={1.5} color={hex} className="relative" />
    </div>
  );
}
