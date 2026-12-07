import pytest

from portfolio.models import Skill


def test_health_responde_ok(api):
    resposta = api.get("/api/health/")
    assert resposta.status_code == 200
    assert resposta.json() == {"status": "ok"}


def test_lista_mostra_so_projetos_publicados(api, projetos):
    resposta = api.get("/api/projects/")
    slugs = {p["slug"] for p in resposta.json()}
    assert slugs == {"api-django", "painel-react"}


def test_lista_nao_expoe_campos_internos(api, projetos):
    projeto = api.get("/api/projects/").json()[0]
    assert "id" not in projeto
    assert "published" not in projeto
    assert "problem" not in projeto  # a lista é leve; o texto longo fica no detalhe


def test_filtro_por_tecnologia(api, projetos):
    resposta = api.get("/api/projects/?tech=python")
    assert [p["slug"] for p in resposta.json()] == ["api-django"]


def test_filtro_por_destaque(api, projetos):
    resposta = api.get("/api/projects/?destaque=true")
    assert [p["slug"] for p in resposta.json()] == ["api-django"]


def test_detalhe_traz_estudo_de_caso(api, projetos):
    resposta = api.get("/api/projects/api-django/")
    assert resposta.status_code == 200
    dados = resposta.json()
    assert dados["problem"] == "P"
    assert dados["technologies"][0]["slug"] == "python"


def test_projeto_despublicado_retorna_404(api, projetos):
    resposta = api.get("/api/projects/rascunho/")
    assert resposta.status_code == 404


@pytest.mark.parametrize("metodo", ["post", "put", "patch", "delete"])
def test_api_e_somente_leitura(api, projetos, metodo):
    resposta = getattr(api, metodo)("/api/projects/api-django/")
    assert resposta.status_code == 405


def test_lista_de_habilidades(api, db):
    Skill.objects.create(name="Python", category="backend", level=4)
    dados = api.get("/api/skills/").json()
    assert dados[0]["name"] == "Python"
    assert dados[0]["category_label"] == "Back-end"


def test_cors_permite_a_origem_do_front(api):
    resposta = api.get("/api/health/", HTTP_ORIGIN="http://localhost:3000")
    assert resposta["Access-Control-Allow-Origin"] == "http://localhost:3000"


def test_cors_nao_libera_origem_desconhecida(api):
    resposta = api.get("/api/health/", HTTP_ORIGIN="http://site-malicioso.com")
    assert "Access-Control-Allow-Origin" not in resposta