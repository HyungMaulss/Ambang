import { BgShapes } from "@/components/bg-shapes";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MenuGuard } from "@/components/menu-guard";
import { ScrollProgress } from "@/components/scroll-progress";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <BgShapes />
      <ScrollProgress />
      <Header />
      <main className="flex-1">
        <MenuGuard>{children}</MenuGuard>
      </main>
      <Footer />
    </div>
  );
}
