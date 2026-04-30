import { Separator } from "@/components/ui/separator";
import Sidebar from "./Sidebar";

function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <h2 className="text-2xl pl-4">My Dashboard</h2>
            <Separator />
            <section className="grid lg:grid-cols-12 gap-12 mt-12">
                <div className="lg:col-span-2">
                    <Sidebar />
                </div>
                <div className="lg:col-span-10">{children}</div>
            </section>
        </div>
    );
}
export default DashboardLayout;
