import Container from "./Container";

type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
};

export default function PageHeader({
  title,
  description,
  eyebrow,
}: PageHeaderProps) {
  return (
    <header className="py-16 sm:py-20">
      <Container>
        {eyebrow && (
          <p className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
        )}
      </Container>
    </header>
  );
}