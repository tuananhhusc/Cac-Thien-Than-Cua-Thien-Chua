import Header from "@/components/Header";
import TableOfContents from "@/components/TableOfContents";
import ArticleBody from "@/components/ArticleBody";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header */}
      <Header />

      {/* Main content area: TOC sidebar + Article */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="flex gap-8 lg:gap-12">
          {/* Sticky Table of Contents - hidden on mobile, shown on lg+ */}
          <aside className="hidden lg:block">
            <TableOfContents />
          </aside>

          {/* Article Body */}
          <main className="flex-1 min-w-0">
            <ArticleBody />
          </main>
        </div>
      </div>

      {/* Mobile TOC (renders its own toggle button + drawer) */}
      <div className="lg:hidden">
        <TableOfContents />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
