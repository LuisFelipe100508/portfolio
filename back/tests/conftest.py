import pytest
from rest_framework.test import APIClient

from portfolio.models import Project, Technology


@pytest.fixture
def api():
    """Cliente HTTP de teste, sem login (como um visitante do site)."""
    return APIClient()


@pytest.fixture
def tecnologias(db):
    python = Technology.objects.create(name="Python", slug="python")
    react = Technology.objects.create(name="React", slug="react")
    return python, react


@pytest.fixture
def projetos(tecnologias):
    python, react = tecnologias

    destaque = Project.objects.create(
        slug="api-django",
        title="API Django",
        summary="Resumo da API",
        problem="P",
        solution="S",
        decisions="D",
        featured=True,
        published=True,
    )
    destaque.technologies.add(python)

    comum = Project.objects.create(
        slug="painel-react",
        title="Painel React",
        summary="Resumo do painel",
        problem="P",
        solution="S",
        decisions="D",
        featured=False,
        published=True,
    )
    comum.technologies.add(react)

    rascunho = Project.objects.create(
        slug="rascunho",
        title="Rascunho",
        summary="Ainda não publicado",
        problem="P",
        solution="S",
        decisions="D",
        published=False,
    )
    return destaque, comum, rascunho