// frontend/types/index.ts

export interface Personnel {
    id: number;
    fullname: string;
    image: string | null;
    personnel_type: 'ACADEMIC' | 'SUPPORT';
    department_name: string;
    position_admin: string; // เช่น คณบดี
    position_job: string;   // เช่น นักวิชาการศึกษา
    email: string;
    expertises: string[];   // รับมาเป็น Array ของ String (['AI', 'Policy'])
    is_executive: boolean;
}

export interface Program {
    id: number;
    name_th: string;
    name_en: string;
    degree_level: 'BACHELOR' | 'MASTER' | 'DOCTOR';
    degree_label: string;
    // New fields
    degree_title_th?: string;
    degree_title_en?: string;
    degree_abbr_th?: string;
    degree_abbr_en?: string;

    duration_years: number;
    career_list: string[]; // ['ตำรวจ', 'ปลัดอำเภอ']
    tqf_file: string | null; // URL ของไฟล์ PDF
    is_active: boolean;
}

export interface DepartmentWithPrograms {
    id: number;
    name_th: string;
    slug: string;
    programs: Program[];
}