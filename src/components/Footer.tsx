export default function Footer() {
    return (
        <footer className="relative mt-16 overflow-hidden">
            {/* Top decorative border */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#DAA520] to-transparent" />

            <div className="bg-gradient-to-b from-[#2C1320] to-[#1A0C14] text-[#B8A07A]">
                <div className="max-w-4xl mx-auto px-6 py-12 text-center">
                    {/* IHS Monogram */}
                    <div className="mb-6">
                        <span
                            className="text-[#DAA520] text-3xl tracking-[0.3em] font-semibold"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            ☩ IHS ☩
                        </span>
                    </div>

                    {/* Motto */}
                    <p
                        className="text-[#8B7D6B] text-xs tracking-[0.25em] uppercase mb-6"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Ad Maiorem Dei Gloriam
                    </p>

                    {/* Divider */}
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#DAA520]/50" />
                        <span className="text-[#DAA520]/50 text-xs">✦</span>
                        <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[#DAA520]/50" />
                    </div>

                    {/* Info columns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-xs md:text-sm">
                        <div>
                            <h4
                                className="text-[#DAA520] text-[0.65rem] tracking-[0.2em] uppercase mb-2 font-semibold"
                                style={{ fontFamily: "var(--font-heading)" }}
                            >
                                Chủ Đề
                            </h4>
                            <p className="text-[#8B7D6B] leading-relaxed">
                                Các Thiên Thần
                                <br />
                                Của Thiên Chúa
                            </p>
                        </div>
                        <div>
                            <h4
                                className="text-[#DAA520] text-[0.65rem] tracking-[0.2em] uppercase mb-2 font-semibold"
                                style={{ fontFamily: "var(--font-heading)" }}
                            >
                                Thể Loại
                            </h4>
                            <p className="text-[#8B7D6B] leading-relaxed">
                                Báo Cáo Nghiên Cứu
                            </p>
                        </div>
                        <div>
                            <h4
                                className="text-[#DAA520] text-[0.65rem] tracking-[0.2em] uppercase mb-2 font-semibold"
                                style={{ fontFamily: "var(--font-heading)" }}
                            >
                                Truyền Thống
                            </h4>
                            <p className="text-[#8B7D6B] leading-relaxed">
                                Giáo Lý Công Giáo
                                <br />
                                Thần Học Hệ Thống
                            </p>
                        </div>
                    </div>

                    {/* Copyright */}
                    <p className="text-[#5A4F40] text-[0.7rem] tracking-wider">
                        © {new Date().getFullYear()} · Các Thiên Thần Của Thiên Chúa · Mọi quyền được bảo lưu
                    </p>
                </div>
            </div>
        </footer>
    );
}
