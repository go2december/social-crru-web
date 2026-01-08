from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DepartmentViewSet, PersonnelViewSet

router = DefaultRouter()
router.register(r'departments', DepartmentViewSet)
router.register(r'personnel', PersonnelViewSet)

urlpatterns = [
    path('', include(router.urls)),
]