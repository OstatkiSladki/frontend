import { ChevronRight } from "lucide-react";
import { Header } from "@/components/Header";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { PlaceListItem, type Place } from "@/components/PlaceListItem";
import { EstablishmentCard, type Establishment } from "@/components/EstablishmentCard";
import { SurpriseBoxCard, type SurpriseBox } from "@/components/SurpriseBoxCard";
import cafeKeks from "@/assets/cafe-keks.jpg";
import cafeSurf from "@/assets/cafe-surf.jpg";
import cafeBread from "@/assets/cafe-bread.jpg";

const places: Place[] = [
  { id: "keks", name: "кафе «КЕКС»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#1a1a1a", logoText: "K·E·K·C" },
  { id: "surf", name: "кафе «Surf coffee»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#fff", logoText: "SURF", logoColor: "#1a1a1a" },
  { id: "bread", name: "кафе «Гриднев\u044a - Хлебъ»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#c8302a", logoText: "Гриднев\u044a" },
  { id: "keks", name: "кафе «КЕКС»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#1a1a1a", logoText: "K·E·K·C" },
];

const establishments: Establishment[] = [
  { id: "keks", image: cafeKeks, name: "кафе «КЕКС»", tags: "Burger · Chiken · Biche · Wings", rating: 5, distance: "600 м", hours: "07:00–00:00" },
  { id: "surf", image: cafeSurf, name: 'кафе «Surf coffee»', tags: "Burger · Chiken · Biche · Wings", rating: 5, distance: "600 м", hours: "08:00–23:00" },
  { id: "bread", image: cafeBread, name: "пекарня «Хлебный Привозъ»", tags: "Burger · Chiken · Biche · Wings", rating: 5, distance: "600 м", hours: "07:00–00:00" },
  { id: "bread", image: cafeBread, name: "пекарня «Хлебный Привозъ»", tags: "Burger · Chiken · Biche · Wings", rating: 5, distance: "600 м", hours: "07:00–00:00" },
];

const boxes: SurpriseBox[] = [
  { name: "кафе «КЕКС»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#1a1a1a", logoText: "K·E·K·C", price: 1200 },
  { name: "кафе «Surf coffee»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#fff", logoText: "SURF", logoColor: "#1a1a1a", price: 1200 },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-[1280px] mx-auto px-6 py-6 space-y-10">
        {/* Section 1: Заведения, близко от вас */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Заведения, близко от вас</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-card rounded-2xl border border-border p-4 shadow-[var(--shadow-card)]">
            <MapPlaceholder />
            <div className="max-h-[280px] overflow-y-auto pr-1 space-y-1">
              {places.map((p, i) => (
                <PlaceListItem key={i} place={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Заведения */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Заведения</h2>
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {establishments.map((e, i) => (
                <EstablishmentCard key={i} item={e} />
              ))}
            </div>
            <button className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-secondary" aria-label="next">
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </section>

        {/* Section 3: Сюрприз бокс */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Сюрприз бокс</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {boxes.map((b, i) => (
              <SurpriseBoxCard key={i} box={b} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
