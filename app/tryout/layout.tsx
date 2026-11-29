import { MenuGuard } from "@/components/menu-guard";

export default function TryoutLayout({ children }: { children: React.ReactNode }) {
  return <MenuGuard>{children}</MenuGuard>;
}
