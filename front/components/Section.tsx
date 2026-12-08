import Container from "./Container";

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function Section({
  id,
  title,
  description,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-16 py-20">
      <Container>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-2xl text-muted">{description}</p>
        )}
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}