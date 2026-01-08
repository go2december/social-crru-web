import Link from "next/link";

// Server Component Fetching
async function getPosts() {
  try {
    const res = await fetch('http://backend:8000/api/posts/', {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    return [];
  }
}

export default async function Home() {
  const posts = await getPosts();

  // กำหนดรายการเมนูทั้งหมดที่นี่ (รวมบุคลากรเข้ามาแล้ว)
  const menuItems = [
    { label: 'หน้าแรก', href: '/' },
    { label: 'เกี่ยวกับคณะ', href: '/about' },
    { label: 'หลักสูตร', href: '/programs' },
    { label: 'บริการวิชาการ', href: '/services' },
    { label: 'บุคลากร', href: '/personnel' }, // ย้ายมาอยู่ที่นี่
    { label: 'ติดต่อเรา', href: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-base-100 font-sans text-base-content">
      {/* Navbar */}
      <div className="navbar bg-primary text-primary-content shadow-xl sticky top-0 z-50">
        <div className="flex-1">
          <Link href="/" className="btn btn-ghost text-2xl font-bold tracking-tighter">
            SOCIAL<span className="font-light">CRRU</span>
          </Link>
          {/* ลบส่วนบุคลากรเดิมตรงนี้ออกแล้ว */}
        </div>

        <div className="flex-none hidden lg:flex gap-1">
          {/* วนลูปแสดงเมนูจากตัวแปร menuItems */}
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="btn btn-ghost btn-sm text-sm font-normal opacity-90 hover:opacity-100"
            >
              {item.label}
            </Link>
          ))}

          <button className="btn btn-sm bg-white text-primary border-none hover:bg-gray-100 ml-2 shadow-sm">
            Login
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover filter brightness-50"
            alt="CRRU Background"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto mt-[-50px]">
          <span className="inline-block py-1 px-3 rounded-full bg-accent/90 text-xs font-bold tracking-wider mb-4 animate-fade-in-up">
            WISDOM FOR LOCAL DEVELOPMENT
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
            คณะสังคมศาสตร์ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-yellow-300">
              มรภ.เชียงราย
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-light">
            มุ่งเน้นการผลิตบัณฑิตนักปฏิบัติ สร้างสรรค์นวัตกรรมสังคม เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn btn-primary btn-lg border-none shadow-orange-500/50 shadow-lg hover:scale-105 transition-transform">
              สมัครเรียนออนไลน์
            </button>
            <button className="btn btn-outline btn-lg text-white hover:bg-white hover:text-black hover:border-white transition-colors">
              หลักสูตรปริญญาตรี
            </button>
          </div>
        </div>
      </div>

      {/* Stats / Strategy Strip */}
      <div className="bg-neutral text-neutral-content py-12 relative z-20 -mt-8 mx-4 md:mx-12 rounded-xl shadow-2xl flex flex-wrap justify-around gap-8 text-center border-t-4 border-accent">
        {[
          { num: '12', label: 'หลักสูตร' },
          { num: '45+', label: 'อาจารย์ผู้ทรงคุณวุฒิ' },
          { num: '2,500+', label: 'นักศึกษาปัจจุบัน' },
          { num: '100%', label: 'การจ้างงานบัณฑิต' }
        ].map((stat, idx) => (
          <div key={idx} className="min-w-[150px]">
            <div className="text-4xl font-bold text-primary mb-1">{stat.num}</div>
            <div className="text-sm opacity-70 uppercase tracking-wide">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* News Grid */}
      <div className="container mx-auto py-20 px-4">
        <div className="flex justify-between items-end mb-10 border-b pb-4 border-base-300">
          <div>
            <h2 className="text-4xl font-bold text-base-content mb-2">ข่าวประชาสัมพันธ์</h2>
            <p className="text-base-content/60">อัปเดตข่าวสารและกิจกรรมล่าสุดจากทางคณะ</p>
          </div>
          <button className="btn btn-outline btn-sm">ดูทั้งหมด</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.length > 0 ? (
            posts.map((post: any) => (
              <div key={post.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
                <figure className="h-56 overflow-hidden">
                  <img
                    src={post.cover_image || `https://placehold.co/600x400/orange/white?text=${post.category}`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </figure>
                <div className="card-body">
                  <div className="flex justify-between items-start">
                    <div className="badge badge-accent badge-outline text-xs">{post.category}</div>
                    <span className="text-xs text-base-content/40">{new Date(post.published_at).toLocaleDateString('th-TH')}</span>
                  </div>
                  <h3 className="card-title mt-2 text-xl font-bold leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-base-content/70 line-clamp-3 mt-2">
                    {post.content}
                  </p>
                  <div className="card-actions justify-end mt-4">
                    <button className="btn btn-link btn-sm text-primary no-underline pl-0 hover:translate-x-1 transition-transform">
                      อ่านต่อ →
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-base-200 rounded-box">
              <span className="loading loading-dots loading-lg text-primary"></span>
              <p className="mt-4 text-base-content/50">กำลังเชื่อมต่อฐานข้อมูล หรือยังไม่มีข่าวประชาสัมพันธ์</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}