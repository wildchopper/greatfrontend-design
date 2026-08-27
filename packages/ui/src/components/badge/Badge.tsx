import './Badge.css';

export interface BadgeProps {
  label?: string;
  tone?: 'error' | 'warning' | 'success' | 'neutral' | 'brand';
  size?: 'small' | 'medium' | 'large';
}

export default function Badge({
  label = 'Badge',
  tone = 'neutral',
  size = 'medium',
}: BadgeProps) {
  return (
    <span className="wds-badge" data-size={size} data-tone={tone}>
      {label}
    </span>
  );
}
