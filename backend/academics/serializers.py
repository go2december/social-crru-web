from rest_framework import serializers
from organization.models import Department
from .models import Program

# 1. Serializer สำหรับตัวหลักสูตร (ตัวลูก)
class ProgramSerializer(serializers.ModelSerializer):
    degree_label = serializers.CharField(source='get_degree_level_display', read_only=True)
    career_list = serializers.SerializerMethodField()
    
    # Map fields from Degree relation
    degree_title_th = serializers.CharField(source='degree.title_th', read_only=True, allow_null=True)
    degree_title_en = serializers.CharField(source='degree.title_en', read_only=True, allow_null=True)
    degree_abbr_th = serializers.CharField(source='degree.abbr_th', read_only=True, allow_null=True)
    degree_abbr_en = serializers.CharField(source='degree.abbr_en', read_only=True, allow_null=True)
    department_name = serializers.CharField(source='department.name_th', read_only=True)

    class Meta:
        model = Program
        fields = [
            'id', 'name_th', 'name_en', 'degree_level', 'degree_label',
            'department_name',
            'degree_title_th', 'degree_title_en', 'degree_abbr_th', 'degree_abbr_en',
            'detail',  # <--- ✅ เพิ่มตรงนี้
            'duration_years', 'career_list', 'tqf_file', 'is_active'
        ] # ไม่มี tuition_fee แล้ว

    def get_career_list(self, obj):
        if not obj.career_paths: return []
        return [job.strip() for job in obj.career_paths.split(',') if job.strip()]

# 2. Serializer สำหรับสาขาวิชา ที่พ่วงหลักสูตรไปด้วย (ตัวแม่) ✅
class DepartmentWithProgramsSerializer(serializers.ModelSerializer):
    # ดึง programs ที่ active อยู่เท่านั้น
    programs = serializers.SerializerMethodField()

    class Meta:
        model = Department
        fields = ['id', 'name_th', 'slug', 'programs']

    def get_programs(self, obj):
        # Filter เฉพาะหลักสูตรที่เปิด (is_active=True) ของสาขานี้
        active_programs = obj.programs.filter(is_active=True)
        return ProgramSerializer(active_programs, many=True, context=self.context).data