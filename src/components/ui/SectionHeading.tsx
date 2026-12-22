export default function SectionHeading({ id, eyebrow, title, text }: { id: string; eyebrow: string; title: string; text?: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="title">{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}
