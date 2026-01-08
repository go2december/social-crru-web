import type { DepartmentWithPrograms } from "@/types";
import { FaDownload, FaBriefcase, FaGraduationCap } from "react-icons/fa";
import Link from "next/link";

// ฟังก์ชันดึงข้อมูลแบบ Group
async function getGroupedPrograms() {
    try {
        const res = await fetch('http://backend:8000/api/academics/grouped-programs/', {
            cache: 'no-store'
        });
        if (!res.ok) throw new Error('Failed to fetch programs');
        return res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

// Helper: เลือกสีตามระดับปริญญา
const getDegreeColor = (level: string) => {
    switch (level) {
        case 'BACHELOR': return 'badge-success'; // สีเขียว
        case 'MASTER': return 'badge-info';    // สีฟ้า
        case 'DOCTOR': return 'badge-secondary'; // สีชมพู
        default: return 'badge-ghost';
    }
};

export default async function ProgramsPage() {
    const departments: DepartmentWithPrograms[] = await getGroupedPrograms();

    return (
        <div className="min-h-screen bg-base-100 pb-20">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-16 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">หลักสูตรที่เปิดสอน</h1>
                <p className="text-lg opacity-90 max-w-2xl mx-auto">
                    มุ่งเน้นการผลิตบัณฑิตนักปฏิบัติ สร้างสรรค์นวัตกรรมสังคม <br />
                    เลือกเรียนในสาขาที่คุณสนใจ เพื่ออนาคตที่ใช่สำหรับคุณ
                </p>
            </div>

            <div className="container mx-auto px-4 mt-12 space-y-16">
                {departments.length > 0 ? (
                    departments.map((dept) => (
                        <section key={dept.id} className="scroll-mt-20" id={dept.slug}>
                            {/* ชื่อสาขาวิชา */}
                            <div className="flex items-center gap-4 mb-8 border-b-2 border-base-200 pb-4">
                                <div className="w-2 h-10 bg-primary rounded-full"></div>
                                <h2 className="text-3xl font-bold text-gray-800">{dept.name_th}</h2>
                            </div>

                            {/* Grid หลักสูตร */}
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
                                {dept.programs.map((program) => (
                                    <div key={program.id} className="card bg-base-100 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                                        <div className="card-body">
                                            {/* หัวข้อหลักสูตร */}
                                            <div className="flex justify-between items-start gap-4">
                                                <Link href={`/programs/${program.id}`} className="hover:no-underline">
                                                    <h3 className="card-title text-xl font-bold text-primary group-hover:text-orange-600 transition-colors">
                                                        {program.name_th}
                                                    </h3>
                                                </Link>
                                                <span className={`badge ${getDegreeColor(program.degree_level)} badge-lg text-white whitespace-nowrap`}>
                                                    {program.degree_label}
                                                </span>
                                            </div>

                                            <p className="text-gray-400 text-sm mb-2">{program.name_en}</p>

                                            {/* ชื่อปริญญา */}
                                            {program.degree_title_th && (
                                                <div className="text-sm text-gray-500 mb-4">
                                                    <span className="font-semibold">ชื่อปริญญา:</span> {program.degree_title_th}
                                                    {program.degree_abbr_th && <span className="ml-2">({program.degree_abbr_th})</span>}
                                                </div>
                                            )}

                                            {/* ข้อมูลระยะเวลา */}
                                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                                                <FaGraduationCap className="text-lg" />
                                                <span>หลักสูตร {program.duration_years} ปี</span>
                                            </div>

                                            {/* Career Paths (Tags) */}
                                            {program.career_list.length > 0 && (
                                                <div className="mb-6">
                                                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                        <FaBriefcase />
                                                        <span>จบแล้วประกอบอาชีพ:</span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {program.career_list.map((job, idx) => (
                                                            <span key={idx} className="badge badge-outline badge-sm bg-base-200 border-none text-gray-700">
                                                                {job}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Actions */}
                                            <div className="card-actions justify-end mt-auto pt-4 border-t border-base-100">
                                                {program.tqf_file ? (
                                                    <a
                                                        href={program.tqf_file}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-outline btn-primary btn-sm gap-2"
                                                    >
                                                        <FaDownload /> ดาวน์โหลด มคอ.2
                                                    </a>
                                                ) : (
                                                    <button className="btn btn-disabled btn-sm btn-ghost">ไม่พบเอกสาร</button>
                                                )}
                                                <Link href={`/programs/${program.id}`} className="btn btn-ghost btn-sm">
                                                    ดูรายละเอียด
                                                </Link>
                                                <button className="btn btn-primary btn-sm text-white">สมัครเรียน</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))
                ) : (
                    <div className="text-center py-20">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                        <p className="mt-4 text-gray-500">กำลังโหลดข้อมูลหลักสูตร...</p>
                    </div>
                )}
            </div>
        </div>
    );
}