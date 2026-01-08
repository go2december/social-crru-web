from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProgramViewSet, GroupedProgramViewSet

router = DefaultRouter()
router.register(r'programs', ProgramViewSet)
router.register(r'grouped-programs', GroupedProgramViewSet, basename='grouped-programs') # API ใหม่

urlpatterns = [
    path('', include(router.urls)),
]