from rest_framework import viewsets
from organization.models import Department
from .models import Program
from .serializers import ProgramSerializer, DepartmentWithProgramsSerializer

# View สำหรับดูหลักสูตรรายตัว (เหมือนเดิม เผื่อใช้หน้า Detail)
class ProgramViewSet(viewsets.ModelViewSet):
    queryset = Program.objects.filter(is_active=True)
    serializer_class = ProgramSerializer

# View ใหม่! สำหรับหน้า "รวมหลักสูตรแยกตามสาขา" ✅
class GroupedProgramViewSet(viewsets.ReadOnlyModelViewSet):
    # ดึงสาขาทั้งหมดที่มีหลักสูตรอยู่จริง (distinct) เพื่อไม่ให้แสดงสาขาเปล่าๆ
    queryset = Department.objects.filter(programs__isnull=False).distinct()
    serializer_class = DepartmentWithProgramsSerializer