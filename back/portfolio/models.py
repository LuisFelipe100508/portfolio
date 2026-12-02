from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Technology(models.Model):
    name = models.CharField("nome", max_length=50, unique=True)
    slug = models.SlugField("slug", max_length=60, unique=True)

    class Meta:
        verbose_name = "tecnologia"
        verbose_name_plural = "tecnologias"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Project(models.Model):
    title = models.CharField("título", max_length=120)
    slug = models.SlugField("slug", max_length=140, unique=True)
    summary = models.CharField(
        "resumo", max_length=200, help_text="Aparece no card da grade de projetos."
    )
    problem = models.TextField("problema")
    solution = models.TextField("solução")
    decisions = models.TextField("decisões técnicas")
    results = models.TextField("resultados", blank=True)
    technologies = models.ManyToManyField(
        Technology, verbose_name="tecnologias", related_name="projects", blank=True
    )
    github_url = models.URLField("link do GitHub", blank=True)
    demo_url = models.URLField("link da demo", blank=True)
    image_url = models.URLField("link da imagem de capa", blank=True)
    featured = models.BooleanField("destaque", default=False)
    published = models.BooleanField("publicado", default=True)
    order = models.PositiveSmallIntegerField(
        "ordem", default=0, help_text="Menor número aparece primeiro."
    )
    created_at = models.DateTimeField("criado em", auto_now_add=True)
    updated_at = models.DateTimeField("atualizado em", auto_now=True)

    class Meta:
        verbose_name = "projeto"
        verbose_name_plural = "projetos"
        ordering = ["order", "-created_at"]

    def __str__(self):
        return self.title


class Skill(models.Model):
    class Category(models.TextChoices):
        BACKEND = "backend", "Back-end"
        FRONTEND = "frontend", "Front-end"
        DATABASE = "database", "Banco de dados"
        TOOLS = "tools", "Ferramentas"
        OTHER = "other", "Outras"

    name = models.CharField("nome", max_length=50, unique=True)
    category = models.CharField(
        "categoria", max_length=20, choices=Category.choices, default=Category.OTHER
    )
    level = models.PositiveSmallIntegerField(
        "nível",
        default=1,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="1 = iniciante, 5 = avançado.",
    )
    order = models.PositiveSmallIntegerField("ordem", default=0)

    class Meta:
        verbose_name = "habilidade"
        verbose_name_plural = "habilidades"
        ordering = ["order", "name"]

    def __str__(self):
        return self.name


class ContactMessage(models.Model):
    name = models.CharField("nome", max_length=100)
    email = models.EmailField("e-mail")
    message = models.TextField("mensagem")
    created_at = models.DateTimeField("recebida em", auto_now_add=True)
    read = models.BooleanField("lida", default=False)

    class Meta:
        verbose_name = "mensagem de contato"
        verbose_name_plural = "mensagens de contato"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.created_at:%d/%m/%Y})"