export default function GlassCard({
  variant = '',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'card',
    variant === 'featured' ? 'card--featured' : '',
    interactive ? 'card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
