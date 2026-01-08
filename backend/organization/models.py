from django.db import models

class Department(models.Model):
    # ... (เหมือนเดิม) ...
    name_th = models.CharField("ชื่อหน่วยงาน (ไทย)", max_length=200)
    name_en = models.CharField("Unit Name (EN)", max_length=200)
    slug = models.SlugField(unique=True)
    phone = models.CharField("เบอร์โทรศัพท์", max_length=50, blank=True)
    def __str__(self): return self.name_th

# ✅ เพิ่ม Model ใหม่: ความเชี่ยวชาญ
class Expertise(models.Model):
    name = models.CharField("ความเชี่ยวชาญ", max_length=100, unique=True)
    
    def __str__(self): return self.name

class Personnel(models.Model):
    # ... (ส่วน Enum TYPE_CHOICES, RANK_CHOICES เหมือนเดิม) ...
    TYPE_CHOICES = (
        ('ACADEMIC', 'สายวิชาการ (อาจารย์)'),
        ('SUPPORT', 'สายสนับสนุน (เจ้าหน้าที่)'),
    )
    RANK_CHOICES = (
        ('', '- ไม่ระบุ -'),
        ('PROF', 'ศาสตราจารย์ (ศ.)'),
        ('ASSOC_PROF', 'รองศาสตราจารย์ (รศ.)'),
        ('ASST_PROF', 'ผู้ช่วยศาสตราจารย์ (ผศ.)'),
        ('LECTURER', 'อาจารย์ (อ.)'),
    )

    personnel_type = models.CharField("ประเภทบุคลากร", max_length=10, choices=TYPE_CHOICES, default='ACADEMIC')
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='members', verbose_name="สังกัด")
    
    # ข้อมูลส่วนตัว
    academic_rank = models.CharField("ตำแหน่งทางวิชาการ", max_length=20, choices=RANK_CHOICES, blank=True, default='')
    prefix = models.CharField("คำนำหน้า", max_length=50)
    first_name = models.CharField("ชื่อจริง", max_length=100)
    last_name = models.CharField("นามสกุล", max_length=100)
    position_admin = models.CharField("ตำแหน่งบริหาร", max_length=200, blank=True)
    position_job = models.CharField("ตำแหน่งงาน", max_length=200, blank=True)

    # รายละเอียด
    image = models.ImageField("รูปโปรไฟล์", upload_to='personnel/', null=True, blank=True)
    email = models.EmailField(blank=True)
    
    # ✅ เปลี่ยน expertise เป็น ManyToMany
    expertises = models.ManyToManyField(Expertise, blank=True, verbose_name="ความเชี่ยวชาญ")
    
    # การแสดงผล
    is_executive = models.BooleanField("แสดงในทำเนียบผู้บริหาร", default=False)
    sequence = models.PositiveIntegerField("ลำดับการแสดงผล", default=999)

    class Meta:
        ordering = ['sequence', 'academic_rank', 'first_name']

    def get_fullname(self):
        rank_display = dict(self.RANK_CHOICES).get(self.academic_rank, '')
        if self.personnel_type == 'ACADEMIC' and self.academic_rank:
            return f"{rank_display} {self.prefix}{self.first_name} {self.last_name}"
        return f"{self.prefix}{self.first_name} {self.last_name}"
    
    def __str__(self):
        return self.get_fullname()