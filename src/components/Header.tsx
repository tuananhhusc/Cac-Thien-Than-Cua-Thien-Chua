export default function Header() {
    return (
        <header className="relative overflow-hidden bg-gradient-to-b from-[#2C1320] via-[#3D1A2E] to-[#4A1018]">
            {/* Cross watermark background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
                <svg
                    viewBox="0 0 200 300"
                    className="w-64 h-96 md:w-80 md:h-[30rem]"
                    fill="currentColor"
                    style={{ color: "#DAA520" }}
                >
                    <rect x="85" y="20" width="30" height="260" rx="2" />
                    <rect x="30" y="80" width="140" height="30" rx="2" />
                </svg>
            </div>

            {/* Decorative top border */}
            <div className="h-1.5 bg-gradient-to-r from-transparent via-[#DAA520] to-transparent" />

            {/* Main Title */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
                <h1
                    className="text-[#F5E6C8] text-3xl md:text-4xl lg:text-5xl leading-snug md:leading-tight font-semibold mb-4 tracking-wide"
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    Các Thiên Thần
                    <br />
                    <span className="text-[#DAA520]">Của Thiên Chúa</span>
                </h1>

                {/* Decorative divider */}
                <div className="flex items-center justify-center gap-3 my-6">
                    <span className="block w-16 md:w-24 h-px bg-gradient-to-r from-transparent to-[#DAA520]" />
                    <span className="text-[#DAA520] text-lg">❖</span>
                    <span className="block w-16 md:w-24 h-px bg-gradient-to-l from-transparent to-[#DAA520]" />
                </div>

                <p
                    className="text-[#B8A07A] text-sm md:text-base tracking-wider leading-relaxed max-w-2xl mx-auto pb-4"
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    Bản Thể · Phẩm Trật · Sứ Mạng
                    <br className="md:hidden" />
                    <span className="hidden md:inline"> · </span>
                    Ảnh Hưởng Trong Đời Sống Đức Tin
                </p>
            </div>

            {/* Decorative bottom border */}
            <div className="h-1 bg-gradient-to-r from-transparent via-[#DAA520] to-transparent" />
        </header>
    );
}
