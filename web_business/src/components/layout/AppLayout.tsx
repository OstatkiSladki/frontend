import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const AppLayout = ({ title, subtitle, children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen w-full flex bg-background">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar title={title} subtitle={subtitle} />
        <main className="flex-1 px-8 pb-10 animate-fade-in">{children}</main>
      </div>
    </div>
  );
};

export default AppLayout;
