import Link from "next/link";
import { FaDownload, FaBriefcase, FaArrowLeft, FaClock, FaGraduationCap } from "react-icons/fa";

// Interface สำหรับข้อมูลหลักสูตรเดี่ยว
interface ProgramDetail {
    id: number;
    name_th: string;
    name_en: string;
    degree_level: string;
    degree_label: string;
    department_name: string;
    detail: string; // รายละเอียดที่เราเพิ่งเพิ่ม
    duration_years: number;
    career_list: string[];
    tqf_file: string | null;
    is_active: boolean;
}

// ฟังก์ชันดึงข้อมูลตาม ID
async function getProgram(id: string) {
    try {
        const res = await fetch(`http://backend:8000/api/academics/programs/${id}/`, {
            cache: 'no-store'
        });
        if (!res.ok) return null;
        return res.json();
    } catch (error) {
        return null;
    }
}

export default async function ProgramDetailPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const program: ProgramDetail = await getProgram(params.id);

    if (!program) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-300">404</h1>
                    <p className="text-gray-500 mt-2">ไม่พบข้อมูลหลักสูตร</p>
                    <Link href="/programs" className="btn btn-link mt-4">กลับไปหน้าหลักสูตร</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-100 pb-20">
            {/* Header Banner */}
            <div className="bg-neutral text-neutral-content py-12">
                <div className="container mx-auto px-4">
                    <Link href="/programs" className="btn btn-ghost btn-sm text-gray-400 gap-2 mb-6 hover:text-white pl-0">
                        <FaArrowLeft /> ย้อนกลับ
                    </Link>
                    <div className="badge badge-primary mb-4">{program.degree_label}</div>
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-2">{program.name_th}</h1>
                    <p className="text-xl text-gray-400 font-light">{program.name_en}</p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Content: รายละเอียด */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-xl border border-base-200">
                            <div className="card-body">
                                <h2 className="text-2xl font-bold border-l-4 border-primary pl-4 mb-6 text-gray-800">
                                    รายละเอียดหลักสูตร
                                </h2>

                                {/* ส่วนแสดงเนื้อหา (รองรับการเว้นบรรทัด) */}
                                <div className="prose max-w-none text-gray-600 whitespace-pre-line leading-relaxed">
                                    {program.detail || "ยังไม่มีข้อมูลรายละเอียดเพิ่มเติมสำหรับหลักสูตรนี้"}
                                </div>

                                <div className="divider my-8"></div>

                                <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-gray-700">
                                    <FaBriefcase className="text-primary" />
                                    เส้นทางอาชีพในอนาคต
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {program.career_list.length > 0 ? (
                                        program.career_list.map((job, idx) => (
                                            <span key={idx} className="badge badge-lg badge-outline py-4 px-4 bg-gray-50 border-gray-300 text-gray-600">
                                                {job}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-gray-400">- ไม่ระบุ -</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar: ข้อมูลสรุป & ดาวน์โหลด */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* กล่องข้อมูลสำคัญ */}
                        <div className="card bg-base-100 shadow-xl border border-base-200">
                            <div className="card-body">
                                <h3 className="font-bold text-gray-500 mb-4 uppercase tracking-wider text-sm">ข้อมูลจำเพาะ</h3>

                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-primary">
                                        <FaGraduationCap size={20} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-400">สังกัดสาขาวิชา</div>
                                        <div className="font-semibold">{program.department_name}</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <FaClock size={18} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-400">ระยะเวลาเรียน</div>
                                        <div className="font-semibold">{program.duration_years} ปี</div>
                                    </div>
                                </div>

                                {/* ปุ่ม Action */}
                                <div className="space-y-3">
                                    <button className="btn btn-primary w-full text-lg shadow-lg shadow-orange-200">
                                        สมัครเรียนหลักสูตรนี้
                                    </button>

                                    {program.tqf_file ? (
                                        <a
                                            href={program.tqf_file}
                                            target="_blank"
                                            className="btn btn-outline w-full gap-2 group"
                                        >
                                            <FaDownload className="group-hover:translate-y-1 transition-transform" />
                                            ดาวน์โหลด มคอ.2
                                        </a>
                                    ) : (
                                        <button className="btn btn-disabled w-full">ไม่พบเอกสาร มคอ.2</button>
                                    )}
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}