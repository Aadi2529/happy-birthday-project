export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <header className="page-header">
      {eyebrow && <span className="page-header-eyebrow">{eyebrow}</span>}
      <h1 className="page-header-title">{title}</h1>
      {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
    </header>
  );
}
