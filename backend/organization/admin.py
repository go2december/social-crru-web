from django.contrib import admin
from .models import Department, Personnel, Expertise # อย่าลืม import Expertise

@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name_th', 'slug')
    prepopulated_fields = {'slug': ('name_en',)}

# ✅ เพิ่มหน้าจัดการ Expertise
@admin.register(Expertise)
class ExpertiseAdmin(admin.ModelAdmin):
    search_fields = ('name',)

@admin.register(Personnel)
class PersonnelAdmin(admin.ModelAdmin):
    list_display = ('get_fullname', 'personnel_type', 'department', 'is_executive')
    list_filter = ('personnel_type', 'department', 'expertises') # กรองตามความเชี่ยวชาญได้แล้ว!
    search_fields = ('first_name', 'expertises__name') # ค้นหาจากความเชี่ยวชาญได้
    
    # ✅ ใช้ Widget แบบเลือกซ้าย-ขวา ให้จัดการง่าย
    filter_horizontal = ('expertises',)