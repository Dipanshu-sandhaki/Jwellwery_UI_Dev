type SectionHeadingProps = {
  children: React.ReactNode;
  id: string;
  italic?: boolean;
};

export default function SectionHeading({
  children,
  id,
  italic = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`section-heading${italic ? " section-heading--italic" : ""}`}
    >
      <span aria-hidden="true" />
      <h2 id={id}>{children}</h2>
      <span aria-hidden="true" />
    </div>
  );
}
