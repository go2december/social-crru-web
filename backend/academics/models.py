from django.db import models
from organization.models import Department

class Program(models.Model):
    DEGREE_CHOICES = (
        ('BACHELOR', 'ปริญญาตรี'),
        ('MASTER', 'ปริญญาโท'),
        ('DOCTOR', 'ปริญญาเอก'),
    )

    # เชื่อมโยงกับสาขา (สำคัญ: related_name='programs' จะใช้ดึงข้อมูลย้อนกลับ)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, verbose_name="สาขาวิชา", related_name="programs")
    name_th = models.CharField("ชื่อหลักสูตร (ไทย)", max_length=255)
    name_en = models.CharField("Curriculum Name (EN)", max_length=255)
    degree_level = models.CharField("ระดับปริญญา", max_length=20, choices=DEGREE_CHOICES, default='BACHELOR')

    
    # เชื่อมโยงกับ Degree (New App)
    degree = models.ForeignKey(
        "references.Degree", 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        verbose_name="ชื่อปริญญา"
    )

    detail = models.TextField("รายละเอียดหลักสูตร", blank=True, help_text="คำอธิบาย, จุดเด่น, หรือวัตถุประสงค์ของหลักสูตร")
    
    career_paths = models.TextField("อาชีพที่รองรับ", help_text="คั่นด้วยเครื่องหมายจุลภาค (,)")
    duration_years = models.IntegerField("ระยะเวลาเรียน (ปี)", default=4)
    
    # ตรวจสอบฟิลด์นี้: ต้องเป็น FileField
    tqf_file = models.FileField("ไฟล์ มคอ.2 (PDF)", upload_to='curriculums/', null=True, blank=True)
    is_active = models.BooleanField("เปิดรับสมัครอยู่", default=True)

    def __str__(self): return self.name_th