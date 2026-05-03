import { Star, Footprints, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export interface Establishment {
  id?: string;
  image: string;
  name: string;
  tags: string;
  rating: number;
  distance: string;
  hours: string;
}

export const EstablishmentCard = ({ item }: { item: Establishment }) => (
  <Link
    to={`/place/${item.id ?? "keks"}`}
    className="bg-card rounded-2xl border border-border overflow-hidden shadow-[var(--shadow-card)] hover:shadow-md transition-shadow cursor-pointer w-[230px] shrink-0 block"
  >
    <img src={item.image} alt={item.name} className="w-full h-32 object-cover" loading="lazy" width={230} height={128} />
    <div className="p-3">
      <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
      <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{item.tags}</p>
      <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Star className="w-3 h-3 fill-star text-star" />
          <span className="font-semibold text-foreground">{item.rating}</span>
        </span>
        <span className="flex items-center gap-1">
          <Footprints className="w-3 h-3" />
          {item.distance}
        </span>
        <span className="flex items-center gap-1 ml-auto">
          <Clock className="w-3 h-3" />
          {item.hours}
        </span>
      </div>
    </div>
  </Link>
);
