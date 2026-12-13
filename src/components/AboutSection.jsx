export function AboutSection({ title, description }) {
  return (
    <section id="o-projekcie" className="about-section">
      <h3>{title}</h3>
      <p>{description}</p>
    </section>
  );
}