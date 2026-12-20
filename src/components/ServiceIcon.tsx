import { Code2, Gauge, LayoutDashboard, Palette, Plug, ShoppingBag, Smartphone, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  code: Code2,
  'shopping-bag': ShoppingBag,
  'layout-dashboard': LayoutDashboard,
  plug: Plug,
  smartphone: Smartphone,
  gauge: Gauge,
  palette: Palette,
  wrench: Wrench,
};

export function ServiceIcon({ name, size = 24 }: { name: string; size?: number }) {
  const Icon = ICONS[name] || Code2;
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}
