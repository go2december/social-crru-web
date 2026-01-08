from rest_framework import viewsets
from .models import Department, Personnel
from .serializers import DepartmentSerializer, PersonnelSerializer

class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer

class PersonnelViewSet(viewsets.ModelViewSet):
    queryset = Personnel.objects.all()
    serializer_class = PersonnelSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        # รองรับการกรอง ?type=ACADEMIC หรือ ?is_executive=true
        p_type = self.request.query_params.get('type')
        is_exec = self.request.query_params.get('is_executive')

        if p_type:
            queryset = queryset.filter(personnel_type=p_type)
        if is_exec:
            queryset = queryset.filter(is_executive=True)

        return queryset