import Container from "@/components/Container";
import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <Container className="py-16 sm:py-20">
      <p role="status" className="sr-only">
        Carregando projeto…
      </p>
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-6 h-12 w-3/4" />
      <Skeleton className="mt-4 h-6 w-2/3" />
      <div className="mt-6 flex gap-2">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-16" />
      </div>
      <div className="mt-12 max-w-3xl space-y-4">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-24 w-full" />
      </div>
    </Container>
  );
}