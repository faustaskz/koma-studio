import { Search, Megaphone, LayoutTemplate, TrendingUp } from 'lucide-react';
import type { ServiceKey } from './data';

const ICONS = {
  google: Search,
  meta: Megaphone,
  web: LayoutTemplate,
  seo: TrendingUp,
} as const;

export default function ServiceIcon({ k }: { k: ServiceKey }) {
  const Icon = ICONS[k];
  return <Icon aria-hidden="true" />;
}
