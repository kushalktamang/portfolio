import DesktopNav from "@/components/layout/navbar/desktopNav";
import MobileNavbar from "@/components/layout/navbar/mobileNav";

function Home() {
  return (
    <section
      id="main"
      className="relative flex flex-col h-dvh w-full transition-colors duration-300"
    >
      <MobileNavbar />
      <DesktopNav />
      {/* <h1 className="text-5xl text-center p-10">portfolio/kushalktamang</h1> */}
    </section>
  );
}

export default Home;
