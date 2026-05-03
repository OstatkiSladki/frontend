import { Map } from "lucide-react";

export const MapPlaceholder = () => (
  <div className="relative w-full h-full min-h-[280px] rounded-2xl bg-gradient-to-br from-secondary to-accent/40 flex flex-col items-center justify-center border border-border overflow-hidden">
    <Map className="w-12 h-12 text-primary mb-3" />
    <p className="text-sm font-semibold text-foreground">Карта в работе</p>
    <p className="text-xs text-muted-foreground mt-1">Скоро здесь появится интерактивная карта</p>
    <div className="absolute top-3 right-3 bg-background/90 backdrop-blur px-3 py-1.5 rounded-full text-xs text-foreground border border-border">
      Радиус: <span className="text-primary font-semibold">1 км</span>
    </div>
  </div>
);
