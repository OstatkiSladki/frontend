import { Search, ChevronDown } from "lucide-react";

interface TopbarProps {
  title: string;
  subtitle: string;
}

const Topbar = ({ title, subtitle }: TopbarProps) => {
  return (
    <header className="flex items-start justify-between gap-6 px-10 pt-8 pb-6">
      <div>
        <h1 className="text-[42px] leading-none font-bold text-foreground">{title}</h1>
        <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-[420px]">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search for anything..."
            className="w-full h-12 rounded-full bg-surface border border-border pl-12 pr-5 text-sm outline-none focus:border-primary/50 transition shadow-soft placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="flex items-center gap-3 bg-surface border border-border rounded-full pl-1.5 pr-4 py-1.5 shadow-soft">
          <div className="h-9 w-9 rounded-full bg-foreground text-background grid place-items-center text-xs font-bold overflow-hidden">
            AM
          </div>
          <div className="leading-tight pr-1">
            <div className="text-sm font-semibold">Alex meian</div>
            <div className="text-[11px] text-muted-foreground">Prodcut manager</div>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
