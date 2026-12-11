type SkeletonProps = {
  className?: string;
};

// Bloco cinza pulsante que ocupa o lugar do conteúdo enquanto ele carrega.
export default function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-border ${className}`}
    />
  );
}