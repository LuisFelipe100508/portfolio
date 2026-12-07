from rest_framework import mixins, viewsets
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
    throttle_classes,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Project, Skill
from .serializers import (
    ProjectDetailSerializer,
    ProjectListSerializer,
    SkillSerializer,
)


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """Lista (com filtro opcional ?tech=slug) e detalhe de projetos publicados."""

    lookup_field = "slug"

    def get_queryset(self):
        queryset = Project.objects.filter(published=True).prefetch_related(
            "technologies"
        )
        if self.action == "list":
            tech = self.request.query_params.get("tech")
            if tech:
                queryset = queryset.filter(technologies__slug=tech)

            if self.request.query_params.get("destaque") == "true":
                queryset = queryset.filter(featured=True)
        return queryset

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProjectDetailSerializer
        return ProjectListSerializer


class SkillViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    """Somente listagem de habilidades."""

    queryset = Skill.objects.all()
    serializer_class = SkillSerializer


@api_view(["GET"])
@authentication_classes([])
@permission_classes([AllowAny])
@throttle_classes([])
def health(request):
    """Endpoint de saúde: usado para acordar o servidor e monitorá-lo."""
    return Response({"status": "ok"})