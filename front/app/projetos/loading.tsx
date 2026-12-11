import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <PageHeader eyebrow="Portfólio" title="Projetos" />
      <Container className="pb-24">
        <p role="status" className="sr-only">
          Carregando projetos…
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <Skeleton key={item} className="h-56" />
          ))}
        </div>
      </Container>
    </>
  );
}