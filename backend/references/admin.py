from django.contrib import admin
from .models import Degree

@admin.register(Degree)
class DegreeAdmin(admin.ModelAdmin):
    list_display = ('title_th', 'abbr_th', 'title_en', 'abbr_en')
    search_fields = ('title_th', 'title_en', 'abbr_th', 'abbr_en')
