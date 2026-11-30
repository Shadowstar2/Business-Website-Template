import React from 'react';
import {
  Wrench,
  Flame,
  Droplets,
  FlameKindling,
  Bath,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Hammer,
  Home,
  Fan,
  Thermometer,
  Wind,
  Shovel,
  TreePine,
  Truck,
  Paintbrush,
  Sparkles,
  Bug,
  Lock,
  Key,
  Search,
  AlertTriangle,
  CheckCircle2,
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  Mail,
  Calendar,
  Briefcase,
  Building,
  HelpCircle,
  LucideProps,
  LucideIcon
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Wrench,
  Flame,
  Droplets,
  FlameKindling,
  Bath,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Hammer,
  Home,
  Fan,
  Thermometer,
  Wind,
  Shovel,
  TreePine,
  Truck,
  Paintbrush,
  Sparkles,
  Bug,
  Lock,
  Key,
  Search,
  AlertTriangle,
  CheckCircle2,
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  Mail,
  Calendar,
  HelpCircle,
  Briefcase,
  Building
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, ...props }) => {
  const IconComponent = ICON_MAP[name] || Briefcase;
  return <IconComponent {...props} />;
};
