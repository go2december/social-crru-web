from rest_framework import serializers
from .models import Department, Personnel, Expertise

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

class PersonnelSerializer(serializers.ModelSerializer):
    fullname = serializers.CharField(source='get_fullname', read_only=True)
    department_name = serializers.CharField(source='department.name_th', read_only=True)
    
    # ✅ ดึงชื่อความเชี่ยวชาญออกมาเป็น List String
    expertises = serializers.SlugRelatedField(
        many=True, 
        read_only=True, 
        slug_field='name'
    )

    class Meta:
        model = Personnel
        fields = [
            'id', 'fullname', 'image', 'personnel_type', 
            'department_name', 'position_admin', 'position_job', 
            'email', 'expertises', 'is_executive' # เปลี่ยน expertise เป็น expertises
        ]