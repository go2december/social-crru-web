from django.db import models

class Degree(models.Model):
    title_th = models.CharField("ชื่อปริญญา (เต็ม) - ไทย", max_length=255)
    title_en = models.CharField("Degree Title (Full) - EN", max_length=255)
    abbr_th = models.CharField("ชื่อปริญญา (ย่อ) - ไทย", max_length=50)
    abbr_en = models.CharField("Degree Title (Abbr) - EN", max_length=50)

    def __str__(self):
        return f"{self.title_th} ({self.abbr_th})"
