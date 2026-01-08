from django.db import models
from django.contrib.auth.models import AbstractUser

# 1. ขยาย User เพื่อรองรับ อาจารย์/เจ้าหน้าที่
class User(AbstractUser):
    ROLE_CHOICES = (
        ('ADMIN', 'ผู้ดูแลระบบ'),
        ('TEACHER', 'อาจารย์'),
        ('STAFF', 'เจ้าหน้าที่'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='STAFF')

# 4. ข่าวและกิจกรรม (ตามยุทธศาสตร์)
class Post(models.Model):
    title = models.CharField("หัวข้อข่าว", max_length=255)
    content = models.TextField("เนื้อหา")
    category = models.CharField("หมวดหมู่", max_length=50, default='NEWS')
    published_at = models.DateTimeField(auto_now_add=True)
    cover_image = models.ImageField(upload_to='posts/', null=True, blank=True)

    class Meta:
        ordering = ['-published_at']
