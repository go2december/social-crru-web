import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import Post

def seed():
    if Post.objects.exists():
        print("Data already exists.")
        return

    Post.objects.create(
        title="เปิดรับสมัครนักศึกษาใหม่ 2568",
        content="คณะสังคมศาสตร์เปิดรับสมัครนักศึกษาใหม่ รอบ Portfolio แล้ววันนี้ ดูรายละเอียดเพิ่มเติมที่เว็บไซต์คณะ",
        category="ADMISSION"
    )
    Post.objects.create(
        title="ขอเชิญร่วมงานวันไหว้ครู",
        content="ขอเชิญคณาจารย์และนักศึกษาทุกชั้นปี เข้าร่วมพิธีไหว้ครูประจำปีการศึกษา 2568 ณ หอประชุมใหญ่",
        category="ACTIVITY"
    )
    Post.objects.create(
        title="โครงการบริการวิชาการแก่สังคม",
        content="คณะสังคมศาสตร์ลงพื้นที่บริการวิชาการ ให้ความรู้ด้านกฎหมายแก่ชุมชน",
        category="ACADEMIC"
    )
    print("Seeded 3 posts successfully.")

if __name__ == '__main__':
    seed()
