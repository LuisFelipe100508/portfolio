from django.contrib import admin
from django.urls import include, path

from config.settings.base import ADMIN_URL

urlpatterns = [
    path(ADMIN_URL, admin.site.urls),
    path("api/", include("portfolio.urls")),
]