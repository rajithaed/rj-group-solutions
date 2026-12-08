export function TechVisual() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/engineering-services-hero.jpg`}
      alt="Two colleagues working at a desk with AI model code, a cloud architecture diagram, and mobile product sketches"
      className="hero-visual"
      width={1122}
      height={1402}
      fetchPriority="high"
    />
  );
}
