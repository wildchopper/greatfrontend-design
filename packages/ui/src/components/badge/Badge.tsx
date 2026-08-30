import './Badge.css';

export interface BadgeProps {
  label: string;
  tone?: 'error' | 'warning' | 'success' | 'neutral' | 'brand';
  size?: 'sm' | 'md' | 'lg';
}

export default function Badge({
  label,
  tone = 'neutral',
  size = 'md',
}: BadgeProps) {
  return (
    <span className="wds-badge" data-size={size} data-tone={tone}>
      {label}
    </span>
  );
}
