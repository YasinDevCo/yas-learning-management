import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Footer";
import Landing from "./(nondashboard)/landing/page";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <NonDashboardNavbar />

      <main className="flex flex-grow w-full h-full justify-center items-center">
        <Landing />
      </main>
      <Footer />
    </div>
  );
}
