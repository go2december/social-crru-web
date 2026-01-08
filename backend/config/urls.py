from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('core.urls')), # เพิ่มบรรทัดนี้
    path('api/org/', include('organization.urls')),    # <-- เพิ่มบรรทัดนี้
    path('api/academics/', include('academics.urls')), # เพิ่ม Academics API
]

# ให้ Django เสิร์ฟรูปภาพได้ในโหมด Dev
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)