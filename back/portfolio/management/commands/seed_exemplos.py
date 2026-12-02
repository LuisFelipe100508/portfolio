from django.core.management.base import BaseCommand
from django.utils.text import slugify

from portfolio.models import Project, Skill, Technology

TECNOLOGIAS = [
    "Python",
    "Django",
    "PostgreSQL",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Next.js",
]

PROJETOS = [
    {
        "slug": "exemplo-api-de-tarefas",
        "title": "Exemplo: API de tarefas",
        "summary": "Projeto de exemplo. Troque pelo seu projeto real no Admin.",
        "problem": "Descreva aqui o problema que o projeto resolve.",
        "solution": "Descreva aqui como você resolveu o problema.",
        "decisions": "Explique as escolhas técnicas e por que as fez.",
        "results": "Conte o que foi alcançado, com números se possível.",
        "featured": True,
        "order": 1,
        "tecnologias": ["Python", "Django", "PostgreSQL"],
    },
    {
        "slug": "exemplo-painel-de-dados",
        "title": "Exemplo: Painel de dados",
        "summary": "Projeto de exemplo. Troque pelo seu projeto real no Admin.",
        "problem": "Descreva aqui o problema que o projeto resolve.",
        "solution": "Descreva aqui como você resolveu o problema.",
        "decisions": "Explique as escolhas técnicas e por que as fez.",
        "results": "",
        "featured": True,
        "order": 2,
        "tecnologias": ["React", "TypeScript", "Tailwind CSS"],
    },
    {
        "slug": "exemplo-chatbot-de-atendimento",
        "title": "Exemplo: Chatbot de atendimento",
        "summary": "Projeto de exemplo. Troque pelo seu projeto real no Admin.",
        "problem": "Descreva aqui o problema que o projeto resolve.",
        "solution": "Descreva aqui como você resolveu o problema.",
        "decisions": "Explique as escolhas técnicas e por que as fez.",
        "results": "",
        "featured": False,
        "order": 3,
        "tecnologias": ["Python", "Django"],
    },
]

HABILIDADES = [
    # (nome, categoria, nível provisório, ordem)
    ("Python", Skill.Category.BACKEND, 4, 1),
    ("Django", Skill.Category.BACKEND, 4, 2),
    ("SQL", Skill.Category.DATABASE, 3, 3),
    ("HTML e CSS", Skill.Category.FRONTEND, 4, 4),
    ("JavaScript", Skill.Category.FRONTEND, 2, 5),
    ("TypeScript", Skill.Category.FRONTEND, 1, 6),
    ("React", Skill.Category.FRONTEND, 1, 7),
    ("Next.js", Skill.Category.FRONTEND, 1, 8),
    ("Git e GitHub", Skill.Category.TOOLS, 4, 9),
]


class Command(BaseCommand):
    help = "Cria projetos e habilidades de exemplo (sem sobrescrever o que já existe)."

    def handle(self, *args, **options):
        techs = {}
        for nome in TECNOLOGIAS:
            techs[nome], _ = Technology.objects.get_or_create(
                name=nome, defaults={"slug": slugify(nome)}
            )

        for dados in PROJETOS:
            campos = {k: v for k, v in dados.items() if k not in ("slug", "tecnologias")}
            projeto, criado = Project.objects.get_or_create(
                slug=dados["slug"], defaults=campos
            )
            if criado:
                projeto.technologies.set(techs[n] for n in dados["tecnologias"])

        for nome, categoria, nivel, ordem in HABILIDADES:
            Skill.objects.get_or_create(
                name=nome,
                defaults={"category": categoria, "level": nivel, "order": ordem},
            )

        self.stdout.write(self.style.SUCCESS("Dados de exemplo prontos."))