import { Search, X, MapPin, ShoppingCart, ClipboardList, Settings, LogOut, HelpCircle, Bell } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import logo from "@/assets/logo-hands.png";


export const Header = () => {
  const [query, setQuery] = useState("");

  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="Остатки сладки" className="w-9 h-9" width={36} height={36} />
          <span className="font-semibold text-foreground text-[15px]">Остатки сладки</span>
        </Link>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search"
              className="w-full h-11 pl-11 pr-10 rounded-full bg-secondary text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="clear"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button className="flex items-center gap-2 h-11 px-4 rounded-full bg-secondary text-sm font-medium text-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            ул. Текучева 140
          </button>
          <Link
            to="/cart"
            className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/70 transition-colors"
            aria-label="cart"
          >
            <ShoppingCart className="w-5 h-5 text-foreground" />
          </Link>

          <Popover>
            <PopoverTrigger asChild>
              <button className="w-10 h-10 rounded-full bg-muted-foreground/40 hover:opacity-90 transition-opacity" aria-label="profile" />
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-4 rounded-2xl">
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <div className="w-12 h-12 rounded-full bg-primary/30" />
                <div>
                  <p className="font-semibold text-foreground">Иван</p>
                  <button className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
                    Настройки <span>›</span>
                  </button>
                </div>
              </div>

              <div className="mt-3 space-y-1 text-sm">
                <Link to="/orders" className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-secondary text-foreground">
                  <ClipboardList className="w-4 h-4" /> История заказов
                </Link>
              </div>

              <div className="mt-3 pt-3 border-t border-border space-y-1 text-sm">
                <button className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-secondary text-foreground">
                  <HelpCircle className="w-4 h-4" /> Поддержка
                </button>
                <button className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-secondary text-foreground">
                  <Bell className="w-4 h-4" /> Уведомления
                </button>
                <button className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-secondary text-foreground">
                  <Settings className="w-4 h-4" /> О сервисе
                </button>
                <button className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-secondary text-foreground">
                  <LogOut className="w-4 h-4" /> Выйти из аккаунта
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
};
