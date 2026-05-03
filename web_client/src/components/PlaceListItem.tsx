import { Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Stars } from "./Stars";

export interface Place {
  id?: string;
  name: string;
  address: string;
  hours: string;
  tags: string[];
  logoBg: string;
  logoText: string;
  logoColor?: string;
}

export const PlaceListItem = ({ place }: { place: Place }) => (
  <Link
    to={`/place/${place.id ?? "keks"}`}
    className="flex items-center gap-4 p-3 hover:bg-secondary/60 rounded-xl transition-colors cursor-pointer"
  >
    <div
      className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold border border-border"
      style={{ backgroundColor: place.logoBg, color: place.logoColor ?? "#fff" }}
    >
      {place.logoText}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground text-[15px] truncate">{place.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{place.address}</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
          <Clock className="w-3.5 h-3.5" />
          {place.hours}
        </div>
      </div>
      <div className="flex items-center justify-between mt-2 gap-2">
        <Stars rating={5} size={12} />
        <div className="flex gap-1.5">
          {place.tags.map((t) => (
            <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  </Link>
);
