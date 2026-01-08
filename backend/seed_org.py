import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from organization.models import Department, Personnel, Expertise

def seed():
    # 1. Clean up
    Department.objects.all().delete()
    Personnel.objects.all().delete()
    Expertise.objects.all().delete()

    # 2. Departments
    dept_psy = Department.objects.create(name_th="จิตวิทยา", name_en="Psychology", slug="psychology", phone="053-776-000")
    dept_pol = Department.objects.create(name_th="รัฐประศาสนศาสตร์", name_en="Public Administration", slug="pub-admin", phone="053-776-001")

    # 3. Expertise
    exp_ai = Expertise.objects.create(name="AI & Technology")
    exp_policy = Expertise.objects.create(name="Public Policy")
    exp_couns = Expertise.objects.create(name="Counseling")

    # 4. Personnel
    # Executive
    p1 = Personnel.objects.create(
        first_name="สมชาย", last_name="ใจดี",
        prefix="ดร.", academic_rank="ASST_PROF",
        personnel_type="ACADEMIC",
        department=dept_psy,
        position_admin="คณบดี",
        email="somchai@crru.ac.th",
        is_executive=True,
        sequence=1
    )
    p1.expertises.add(exp_couns, exp_policy)

    # Academic
    p2 = Personnel.objects.create(
        first_name="วิชัย", last_name="รักเรียน",
        prefix="อ.", academic_rank="LECTURER",
        personnel_type="ACADEMIC",
        department=dept_pol,
        email="vichai@crru.ac.th",
        is_executive=False
    )
    p2.expertises.add(exp_policy)

    # Support
    Personnel.objects.create(
        first_name="มานี", last_name="มีตา",
        prefix="น.ส.",
        personnel_type="SUPPORT",
        department=dept_psy,
        position_job="นักวิชาการศึกษา",
        email="manee@crru.ac.th",
        is_executive=False
    )

    print("Seeded Organization data successfully.")

if __name__ == '__main__':
    try:
        seed()
    except Exception as e:
        print(f"Error: {e}")
