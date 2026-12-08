export function TechVisual() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/ai-product-engineering.jpg`}
      alt="Engineers reviewing AI model performance and a data flow diagram"
      className="hero-visual"
      width={1122}
      height={1402}
      fetchPriority="high"
    />
  );
}
