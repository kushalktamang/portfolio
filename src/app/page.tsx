import About from "@/components/layout/about/about";
import Footer from "@/components/layout/footer/footer";
import DesktopNav from "@/components/layout/navbar/desktopNav";
import MobileNavbar from "@/components/layout/navbar/mobileNav";
import Profile from "@/components/layout/profile/profile";

function Home() {
  return (
    <section
      id="main"
      className="relative flex flex-col h-dvh w-full transition-colors duration-300"
    >
      <MobileNavbar />
      <DesktopNav />
      <main className="relative z-20 flex min-h-0 flex-1 flex-col">
        <Profile />
        <About />
        <Footer />
      </main>
    </section>
  );
}

export default Home;
