import Button from "@/components/Button";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="Erro 404"
        title="Página não encontrada"
        description="O endereço que você tentou abrir não existe ou foi movido."
      />
      <Container className="pb-24">
        <Button href="/">Voltar ao início</Button>
      </Container>
    </>
  );
}