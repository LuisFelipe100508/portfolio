from django.contrib import admin

from .models import ContactMessage, Project, Skill, Technology


@admin.register(Technology)
class TechnologyAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "published", "featured", "order", "updated_at")
    list_editable = ("published", "featured", "order")
    list_filter = ("published", "featured", "technologies")
    search_fields = ("title", "summary")
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal = ("technologies",)
    fieldsets = (
        ("Identificação", {"fields": ("title", "slug", "summary", "image_url")}),
        ("Estudo de caso", {"fields": ("problem", "solution", "decisions", "results")}),
        ("Stack e links", {"fields": ("technologies", "github_url", "demo_url")}),
        ("Publicação", {"fields": ("published", "featured", "order")}),
    )


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "level", "order")
    list_editable = ("level", "order")
    list_filter = ("category",)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created_at", "read")
    list_filter = ("read",)
    readonly_fields = ("name", "email", "message", "created_at")

    def has_add_permission(self, request):
        # Mensagens só chegam pelo formulário do site, nunca criadas à mão.
        return False