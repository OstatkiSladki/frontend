import { NavLink } from "react-router-dom";
import { LayoutGrid, BarChart3, Layers, MapPin, ChevronLeft } from "lucide-react";
import Logo from "./Logo";

const items = [
  { to: "/", label: "Обзор", icon: LayoutGrid, end: true },
  { to: "/forecast", label: "Прогноз", icon: BarChart3 },
  { to: "/offers", label: "Предложения", icon: Layers },
  { to: "/orders", label: "Заказы", icon: MapPin },
];

const Sidebar = () => {
  return (
    <aside className="hidden md:flex flex-col w-[260px] shrink-0 bg-sidebar text-sidebar-foreground p-6 gap-2 min-h-screen relative">
      <div className="px-1 pt-1 pb-8">
        <Logo />
      </div>

      <button
        type="button"
        aria-label="Свернуть меню"
        className="absolute -right-3.5 top-24 h-7 w-7 grid place-items-center rounded-full bg-surface border border-border shadow-soft text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft size={14} />
      </button>

      <nav className="flex flex-col gap-2 mt-2">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-full text-[15px] font-semibold transition-all ${
                isActive
                  ? "bg-surface text-primary shadow-soft"
                  : "text-foreground/70 hover:text-foreground"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
