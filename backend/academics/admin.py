from django.contrib import admin
from .models import Program

@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = ('name_th', 'degree', 'department', 'degree_level', 'tqf_file', 'is_active')
    list_filter = ('department', 'degree_level', 'is_active')
    search_fields = ('name_th', 'name_en')
    
    # ถ้าต้องการให้เห็นชื่อไฟล์ชัดๆ ในหน้าแก้ไข
    readonly_fields = []
