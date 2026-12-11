export default function SectionHeading({ eyebrow, title, intro, as: Tag = "h2", id }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id}>{title}</Tag>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </div>
  );
}
