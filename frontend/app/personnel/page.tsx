import type { Personnel } from "@/types";

// ฟังก์ชันดึงข้อมูล (รันบน Server Docker)
async function getPersonnel() {
    try {
        const res = await fetch('http://backend:8000/api/org/personnel/', {
            cache: 'no-store'
        });
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export default async function PersonnelPage() {
    const allPersonnel: Personnel[] = await getPersonnel();

    // แยกกลุ่มข้อมูล
    const executives = allPersonnel.filter(p => p.is_executive);
    const academics = allPersonnel.filter(p => p.personnel_type === 'ACADEMIC' && !p.is_executive); // เอาผู้บริหารออกไม่ให้ซ้ำ หรือจะให้ซ้ำก็ได้แล้วแต่ชอบ
    const supports = allPersonnel.filter(p => p.personnel_type === 'SUPPORT' && !p.is_executive);

    return (
        <div className="min-h-screen bg-base-100 pb-20">
            {/* Header */}
            <div className="bg-primary text-primary-content py-12 px-4 text-center">
                <h1 className="text-4xl font-bold mb-2">โครงสร้างองค์กรและบุคลากร</h1>
                <p className="opacity-90">คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย</p>
            </div>

            <div className="container mx-auto px-4 mt-8 space-y-16">

                {/* 1. ส่วนผู้บริหาร (Executives) */}
                {executives.length > 0 && (
                    <section>
                        <h2 className="text-3xl font-bold text-center text-primary mb-8 border-b pb-4">
                            ผู้บริหารคณะ
                        </h2>
                        <div className="flex flex-wrap justify-center gap-8">
                            {executives.map((person) => (
                                <div key={person.id} className="card bg-base-100 w-80 shadow-xl border border-base-200">
                                    <figure className="px-4 pt-4">
                                        <div className="avatar">
                                            <div className="w-48 h-48 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden">
                                                <img
                                                    src={person.image || "https://placehold.co/400x400?text=No+Image"}
                                                    alt={person.fullname}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                        </div>
                                    </figure>
                                    <div className="card-body items-center text-center">
                                        <h3 className="card-title text-xl">{person.fullname}</h3>
                                        <div className="badge badge-secondary p-3">{person.position_admin}</div>
                                        <p className="text-sm text-gray-500 mt-2">{person.email}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 2. สายวิชาการ (Academics) */}
                <section>
                    <h2 className="text-2xl font-bold text-secondary mb-6 border-l-4 border-primary pl-3">
                        คณาจารย์ / สายวิชาการ
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {academics.map((person) => (
                            <div key={person.id} className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-base-200">
                                <figure className="h-48 bg-gray-100 overflow-hidden relative">
                                    <img
                                        src={person.image || "https://placehold.co/400x400/gray/white?text=Personnel"}
                                        alt={person.fullname}
                                        className="w-full h-full object-cover object-top"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                                        <p className="text-white text-xs truncate">{person.department_name}</p>
                                    </div>
                                </figure>
                                <div className="card-body p-4">
                                    <h3 className="font-bold text-lg leading-tight">{person.fullname}</h3>
                                    <p className="text-sm text-gray-500">{person.position_admin || "อาจารย์ประจำสาขา"}</p>

                                    {/* แสดงความเชี่ยวชาญ (Highlights) */}
                                    <div className="mt-3 flex flex-wrap gap-1">
                                        {person.expertises.length > 0 ? (
                                            person.expertises.map((exp, idx) => (
                                                <span key={idx} className="badge badge-outline badge-primary badge-xs">
                                                    {exp}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-xs text-gray-300">- ไม่ระบุความเชี่ยวชาญ -</span>
                                        )}
                                    </div>

                                    <div className="card-actions justify-end mt-4">
                                        <a href={`mailto:${person.email}`} className="btn btn-xs btn-ghost text-gray-400">
                                            📧 ติดต่อ
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. สายสนับสนุน (Support Staff) */}
                <section>
                    <h2 className="text-2xl font-bold text-secondary mb-6 border-l-4 border-gray-400 pl-3">
                        บุคลากรสายสนับสนุน
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {supports.map((person) => (
                            <div key={person.id} className="flex bg-base-100 p-4 rounded-lg shadow border border-base-200 items-center gap-4">
                                <div className="avatar">
                                    <div className="w-16 h-16 rounded-full">
                                        <img src={person.image || "https://placehold.co/100x100?text=Staff"} alt={person.fullname} />
                                    </div>
                                </div>
                                <div>
                                    <div className="font-bold">{person.fullname}</div>
                                    <div className="text-sm text-gray-500">{person.position_job}</div>
                                    <div className="text-xs text-gray-400">{person.department_name}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
}