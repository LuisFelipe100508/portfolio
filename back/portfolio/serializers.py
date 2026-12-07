from rest_framework import serializers

from .models import Project, Skill, Technology


class TechnologySerializer(serializers.ModelSerializer):
    class Meta:
        model = Technology
        fields = ("name", "slug")


class ProjectListSerializer(serializers.ModelSerializer):
    technologies = TechnologySerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = (
            "slug",
            "title",
            "summary",
            "image_url",
            "github_url",
            "demo_url",
            "featured",
            "technologies",
        )


class ProjectDetailSerializer(ProjectListSerializer):
    class Meta(ProjectListSerializer.Meta):
        fields = ProjectListSerializer.Meta.fields + (
            "problem",
            "solution",
            "decisions",
            "results",
        )


class SkillSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(
        source="get_category_display", read_only=True
    )

    class Meta:
        model = Skill
        fields = ("name", "category", "category_label", "level")