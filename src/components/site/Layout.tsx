import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import FloatingWhatsApp from "./FloatingWhatsApp";
import UrgencyBanner from "./UrgencyBanner";
import Reveal from "./Reveal";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="fixed top-0 inset-x-0 z-50">
        <UrgencyBanner />
        <Header />
      </div>
      <main className="flex-1 pt-[88px] lg:pt-[96px]">
        <Reveal>
          <Outlet />
        </Reveal>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Layout;
