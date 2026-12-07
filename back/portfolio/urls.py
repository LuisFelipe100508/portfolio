from django.urls import include, path
from rest_framework.routers import SimpleRouter

from .views import ProjectViewSet, SkillViewSet, health

router = SimpleRouter()
router.register("projects", ProjectViewSet, basename="project")
router.register("skills", SkillViewSet, basename="skill")

urlpatterns = [
    path("health/", health, name="health"),
    path("", include(router.urls)),
]