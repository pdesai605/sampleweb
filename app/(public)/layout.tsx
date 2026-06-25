import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { BackToTop } from "@/components/public/BackToTop";
import { ProgressBar } from "@/components/public/ProgressBar";
import { SearchOverlay } from "@/components/public/SearchOverlay";
import { readData } from "@/lib/data-server";
import type { MenuData, Settings, FooterData, ContactInfo } from "@/types";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [navigation, settings, footer, contact] = await Promise.all([
    readData<MenuData>("navigation"),
    readData<Settings>("settings"),
    readData<FooterData>("footer"),
    readData<ContactInfo>("contact"),
  ]);

  return (
    <>
      <ProgressBar />
      <Navbar navItems={navigation.header} settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer footer={footer} contact={contact} />
      <BackToTop />
      <SearchOverlay />
    </>
  );
}
