export function TechVisual() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/engineering-workspace.jpg`}
      alt="Developers working at monitors with source code visible in the foreground"
      className="hero-visual"
      width={1040}
      height={1300}
      fetchPriority="high"
    />
  );
}
