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
          <p className="animate-enter font-display text-sm font-semibold uppercase tracking-widest text-accent-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="animate-enter mt-3 font-display text-4xl font-extrabold leading-tight [animation-delay:100ms] sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="animate-enter mt-4 max-w-2xl text-lg text-muted [animation-delay:200ms]">
            {description}
          </p>
        )}
      </Container>
    </header>
  );
}