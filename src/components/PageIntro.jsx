export default function PageIntro({ eyebrow, title, accent, description, className = "" }) {
  return (
    <div className={`page-intro ${className}`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h1 className="display-title mb-5">
        {title} {accent && <span className="display-title__accent">{accent}</span>}
      </h1>
      <p className="page-intro__description">{description}</p>
    </div>
  );
}
