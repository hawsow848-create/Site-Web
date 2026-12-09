import {
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  PenTool,
  Server,
  ShieldCheck,
} from 'lucide-react';

interface ExpertiseIconProps {
  readonly id: string;
  readonly className?: string;
}

export function ExpertiseIcon({
  id,
  className = 'h-5 w-5',
}: ExpertiseIconProps) {
  switch (id) {
    case 'sibico-software':
      return <Code2 className={className} aria-hidden="true" />;
    case 'sibico-it-solutions':
      return <Server className={className} aria-hidden="true" />;
    case 'sibico-digital-design':
      return <PenTool className={className} aria-hidden="true" />;
    case 'sibico-ai-innovation':
      return <Cpu className={className} aria-hidden="true" />;
    case 'sibico-academy':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'sibico-cybersecurity':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'sibico-consulting':
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}
