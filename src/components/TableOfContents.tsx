"use client";

import { useEffect, useState, useCallback } from "react";

interface TocItem {
    id: string;
    title: string;
    level: number;
    prefix?: string;
}

const tocItems: TocItem[] = [
    { id: "dan-nhap", title: "Dẫn Nhập: Mầu Nhiệm Thụ Tạo Thuần Linh", level: 2, prefix: "I." },
    { id: "sa-nga", title: "Sự Sa Ngã Của Các Thiên Thần", level: 2, prefix: "II." },
    { id: "non-serviam", title: "Non Serviam", level: 3, prefix: "1." },
    { id: "ma-quy", title: "Động Thái Của Ma Quỷ", level: 3, prefix: "2." },
    { id: "pham-trat", title: "Cấu Trúc Phẩm Trật Thiên Thần", level: 2, prefix: "III." },
    { id: "tong-lanh", title: "Các Tổng Lãnh Thiên Thần", level: 2, prefix: "IV." },
    { id: "micae", title: "Thánh Micae (Michael)", level: 3, prefix: "1." },
    { id: "gabriel", title: "Thánh Gabriel", level: 3, prefix: "2." },
    { id: "raphael", title: "Thánh Raphael", level: 3, prefix: "3." },
    { id: "ban-menh", title: "Thiên Thần Bản Mệnh", level: 2, prefix: "V." },
    { id: "nen-tang-huu-the", title: "Nền Tảng Hữu Thể Học", level: 3, prefix: "1." },
    { id: "bao-ve", title: "Bảo Vệ & Chống Tà Ác", level: 3, prefix: "2." },
    { id: "nhan-thuc", title: "Tác Động Nhận Thức", level: 3, prefix: "3." },
    { id: "chuyen-cau", title: "Cầu Nối Chuyển Cầu", level: 3, prefix: "4." },
    { id: "phung-vu", title: "Thiên Thần Trong Phụng Vụ", level: 2, prefix: "VI." },
    { id: "le-kinh", title: "Các Ngày Lễ Kính", level: 3, prefix: "1." },
    { id: "doi-song-kinh-nguyen", title: "Đời Sống Kinh Nguyện", level: 3, prefix: "2." },
    { id: "nghe-thuat", title: "Nghệ Thuật Thánh", level: 2, prefix: "VII." },
    { id: "ket-luan", title: "Kết Luận", level: 2, prefix: "VIII." },
    { id: "nguon-trich-dan", title: "Tài Liệu Tham Khảo", level: 2, prefix: "IX." },
];

export default function TableOfContents() {
    const [activeId, setActiveId] = useState<string>("");
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = useCallback((id: string) => {
        setIsOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            {
                rootMargin: "-80px 0px -60% 0px",
                threshold: 0.1,
            }
        );

        tocItems.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* ===== MOBILE TOGGLE BUTTON ===== */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
                style={{
                    background: "linear-gradient(135deg, #6B1D2A, #4A1018)",
                    color: "#F5E6C8",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    border: "1px solid rgba(218, 165, 32, 0.3)",
                }}
                aria-label="Mục lục"
            >
                <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    {isOpen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h12M4 18h8" />
                    )}
                </svg>
                MỤC LỤC
            </button>

            {/* ===== MOBILE OVERLAY ===== */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* ===== SIDEBAR INDEX ===== */}
            <nav
                className={`
          fixed lg:sticky top-0 lg:top-8 z-40
          h-screen lg:h-auto lg:max-h-[calc(100vh-4rem)]
          w-72 lg:w-72 xl:w-80
          bg-[#FDFBF7]/98 lg:bg-transparent
          border-r lg:border-r-0 border-[#D4C9B8]
          overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          lg:block
          shrink-0
        `}
            >
                <div className="p-6 lg:p-0">
                    {/* Index Title */}
                    <div className="mb-6 pb-2 border-b-2 border-[#D4C9B8]">
                        <h2
                            className="text-sm tracking-[0.25em] uppercase text-[#6B1D2A] font-semibold"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            Mục Lục
                        </h2>
                        <p className="text-[#8B7D6B] text-[0.65rem] uppercase tracking-widest mt-1" style={{ fontFamily: "var(--font-heading)" }}>Index Theologicum</p>
                    </div>

                    {/* Links */}
                    <ul className="space-y-1 my-4">
                        {tocItems.map(({ id, title, level, prefix }) => (
                            <li key={id} className="relative group">
                                <button
                                    onClick={() => handleClick(id)}
                                    className={`
                    w-full text-left py-1.5 leading-snug transition-all duration-200 flex
                    ${level === 3 ? "pl-8 text-xs text-[#64748B]" : "pl-2 text-sm text-[#334155] font-medium"}
                    ${activeId === id ? "active-index-item" : "hover:text-[#6B1D2A] hover:bg-[#EDE6D6]/50 rounded-sm"}
                  `}
                                >
                                    {/* Prefix (Roman numeral or number) */}
                                    <span
                                        className={`w-8 shrink-0 ${level === 3 ? "text-[#94A3B8]" : "text-[#B8860B]"}`}
                                        style={level === 2 ? { fontFamily: "var(--font-heading)" } : {}}
                                    >
                                        {prefix}
                                    </span>

                                    {/* Title Text */}
                                    <span className={`${activeId === id ? "text-[#6B1D2A] font-semibold" : ""}`}>
                                        {title}
                                    </span>

                                    {/* Active Marker Line */}
                                    {activeId === id && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#6B1D2A] rounded-r-sm" />
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </>
    );
}

