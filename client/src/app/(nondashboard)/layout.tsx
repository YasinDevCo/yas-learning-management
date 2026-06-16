import NonDashboardNavbar from "@/components/NonDashboardNavbar";
import Footer from "@/components/Footer";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen w-full">
            <NonDashboardNavbar />

            <main className="flex flex-grow w-full h-full justify-center items-center">
                {children}
            </main>
            <Footer />
        </div>
    );
}
