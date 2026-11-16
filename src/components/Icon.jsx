import {
  Monitor, ShoppingCart, CodeXml, PanelsTopLeft, ShieldCheck, TrendingUp,
  ArrowUpRight, ArrowLeft, ArrowUp, ChevronDown, Menu, X, Sun, Moon,
  Check, Plus, Sparkles, Quote, Rocket, Search, PencilRuler, Send,
  GraduationCap, HeartPulse, BriefcaseBusiness, Building2, Plane, UserRound,
  Target, UsersRound, Smartphone, Paintbrush, FileCode2, Component, Zap,
  Globe, Cloud, LoaderCircle,
} from 'lucide-react';

const serviceIcons = [Monitor, ShoppingCart, CodeXml, PanelsTopLeft, ShieldCheck, TrendingUp];
const icons = {
  'arrow-up-right': ArrowUpRight, 'arrow-left': ArrowLeft, 'arrow-up': ArrowUp,
  'chevron-down': ChevronDown, menu: Menu, close: X, sun: Sun, moon: Moon,
  check: Check, plus: Plus, sparkles: Sparkles, quote: Quote, rocket: Rocket,
  search: Search, design: PencilRuler, send: Send, education: GraduationCap,
  health: HeartPulse, business: BriefcaseBusiness, building: Building2,
  travel: Plane, person: UserRound, target: Target, people: UsersRound,
  mobile: Smartphone, paintbrush: Paintbrush, file: FileCode2,
  component: Component, zap: Zap, globe: Globe, cloud: Cloud, loading: LoaderCircle,
  monitor: Monitor, cart: ShoppingCart, code: CodeXml, layout: PanelsTopLeft,
  shield: ShieldCheck, growth: TrendingUp,
};

export default function Icon({ name, type = 0, size = 24, strokeWidth = 1.7, className = '', ...props }) {
  const Glyph = icons[name] || serviceIcons[type % serviceIcons.length];
  return <Glyph size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false"
    className={'app-icon ' + className} {...props}/>;
}
