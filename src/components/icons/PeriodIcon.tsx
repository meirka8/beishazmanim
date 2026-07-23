import {
  AlarmClock,
  Ban,
  BookOpen,
  Clock,
  CloudSun,
  Eye,
  Flame,
  Hourglass,
  Moon,
  MoonStar,
  Star,
  Sun,
  SunDim,
  SunMedium,
  Sunrise,
  Sunset,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { PeriodIconKey } from "../../types/zmanim";

const ICONS: Record<PeriodIconKey, LucideIcon> = {
  dawn: Sunrise,
  misheyakir: Eye,
  sunrise: Sun,
  shema: BookOpen,
  shacharit: AlarmClock,
  midday: SunMedium,
  minchaGedolah: SunDim,
  minchaKetanah: CloudSun,
  plagHamincha: Hourglass,
  candleLighting: Flame,
  sunset: Sunset,
  nightfall: Moon,
  havdalah: MoonStar,
  fastBegins: Ban,
  fastEnds: Utensils,
  midnight: Star,
  generic: Clock,
};

interface PeriodIconProps {
  iconKey: PeriodIconKey;
  className?: string;
  strokeWidth?: number;
}

export function PeriodIcon({ iconKey, className, strokeWidth = 1.75 }: PeriodIconProps) {
  const Icon = ICONS[iconKey] ?? Clock;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
