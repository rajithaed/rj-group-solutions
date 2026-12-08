const heroImage = `${import.meta.env.BASE_URL}images/engineering-services-hero`;

export function TechVisual() {
  return (
    <img
      src={`${heroImage}.jpg`}
      srcSet={`${heroImage}-480.jpg 480w, ${heroImage}-768.jpg 768w, ${heroImage}.jpg 1122w`}
      sizes="(min-width: 1440px) 590px, (min-width: 1024px) 43vw, (min-width: 768px) 590px, (min-width: 472px) 440px, calc(100vw - 2rem)"
      alt="Two colleagues working at a desk with AI model code, a cloud architecture diagram, and mobile product sketches"
      className="hero-visual"
      width={1122}
      height={1402}
      fetchPriority="high"
    />
  );
}
