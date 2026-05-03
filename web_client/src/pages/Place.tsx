import { useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Clock, Minus, Plus, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Stars } from "@/components/Stars";
import { ProductModal, type ProductDetails } from "@/components/ProductModal";
import sandwich from "@/assets/sandwich.jpg";
import bananaCake from "@/assets/banana-cake.jpg";
import emptyCart from "@/assets/empty-cart.png";

interface PlaceInfo {
  name: string;
  address: string;
  hours: string;
  logoBg: string;
  logoText: string;
  logoColor?: string;
  logoSubtitle?: string;
}

const placesById: Record<string, PlaceInfo> = {
  keks: {
    name: "кафе «КЕКС»",
    address: "Пушкинская ул., 168/78",
    hours: "07:00–00:00",
    logoBg: "#1a1a1a",
    logoText: "K·E·K·C",
    logoSubtitle: "булки · кафе · любовь",
  },
  surf: {
    name: "кафе «Surf coffee»",
    address: "Пушкинская ул., 168/78",
    hours: "07:00–00:00",
    logoBg: "#fff",
    logoText: "SURF",
    logoColor: "#1a1a1a",
    logoSubtitle: "coffee",
  },
  bread: {
    name: "пекарня «Хлебный Привозъ»",
    address: "Пушкинская ул., 168/78",
    hours: "07:00–00:00",
    logoBg: "#c8302a",
    logoText: "Хлебъ",
  },
};

const baseProducts: ProductDetails[] = [
  { id: "p1", name: "Сэндвич постный", weight: "130г", price: 240, image: sandwich },
  { id: "p2", name: "Кекс банановый", weight: "200г", price: 240, image: bananaCake },
  { id: "p3", name: "Торт Наполеон Миндаль", weight: "130г", price: 240, image: sandwich },
  { id: "p4", name: "Пирожок постный капуста", weight: "130г", price: 240, image: sandwich },
  { id: "p5", name: "Сэндвич постный", weight: "130г", price: 240, image: sandwich },
  { id: "p6", name: "Кекс банановый", weight: "200г", price: 240, image: bananaCake },
  { id: "p7", name: "Торт Наполеон Миндаль", weight: "130г", price: 240, image: sandwich },
  { id: "p8", name: "Пирожок постный капуста", weight: "130г", price: 240, image: sandwich },
];

const Place = () => {
  const { id = "keks" } = useParams();
  const navigate = useNavigate();
  const place = placesById[id] ?? placesById.keks;

  const [cart, setCart] = useState<Record<string, number>>({});
  const [openProduct, setOpenProduct] = useState<ProductDetails | null>(null);

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, c]) => c > 0)
        .map(([pid, count]) => {
          const product = baseProducts.find((p) => p.id === pid);
          return product ? { product, count } : null;
        })
        .filter(Boolean) as { product: ProductDetails; count: number }[],
    [cart]
  );

  const cartTotal = cartItems.reduce((s, i) => s + i.product.price * i.count, 0);

  const addQty = (pid: string, delta: number) =>
    setCart((c) => {
      const next = Math.max(0, (c[pid] ?? 0) + delta);
      const copy = { ...c, [pid]: next };
      if (next === 0) delete copy[pid];
      return copy;
    });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-[1280px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* LEFT */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl border border-border p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-4">
                <div
                  className="w-24 h-24 rounded-xl flex flex-col items-center justify-center shrink-0 border border-border text-center px-1"
                  style={{ backgroundColor: place.logoBg, color: place.logoColor ?? "#fff" }}
                >
                  <span className="font-bold text-sm tracking-wider">{place.logoText}</span>
                  {place.logoSubtitle && (
                    <span className="text-[8px] mt-1 opacity-80">{place.logoSubtitle}</span>
                  )}
                </div>
                <div className="flex-1">
                  <h1 className="font-bold text-foreground text-xl">{place.name}</h1>
                  <p className="text-sm text-muted-foreground mt-0.5">{place.address}</p>
                  <div className="mt-2">
                    <Stars rating={5} size={16} />
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-[12px] px-2.5 py-1 rounded-full bg-accent text-accent-foreground inline-flex items-center gap-1">
                      🧁 Выпечка
                    </span>
                    <span className="text-[12px] px-2.5 py-1 rounded-full bg-[hsl(160_60%_90%)] text-[hsl(160_60%_25%)] inline-flex items-center gap-1">
                      🥪 Сэндвичи
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {place.hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl border border-border p-5 shadow-[var(--shadow-card)]">
              <h2 className="text-xl font-bold text-foreground mb-4">Сегодня доступно</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {baseProducts.map((p) => {
                  const inCart = cart[p.id] ?? 0;
                  return (
                    <div key={p.id} className="rounded-2xl border border-border p-3 flex flex-col bg-card">
                      <h3 className="font-semibold text-sm text-foreground leading-tight min-h-[2.5em]">
                        {p.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">{p.weight}</p>
                      <button
                        onClick={() => setOpenProduct(p)}
                        className="mt-2 rounded-xl overflow-hidden bg-secondary/40 aspect-square block hover:opacity-90 transition-opacity"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          width={200}
                          height={200}
                        />
                      </button>
                      <div className="flex items-center justify-between mt-3">
                        <button
                          onClick={() => addQty(p.id, -1)}
                          disabled={inCart === 0}
                          className="w-7 h-7 rounded-full bg-secondary text-foreground flex items-center justify-center hover:bg-secondary/70 disabled:opacity-40 disabled:cursor-not-allowed"
                          aria-label="minus"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-medium text-foreground">{inCart}</span>
                        <button
                          onClick={() => addQty(p.id, 1)}
                          className="w-7 h-7 rounded-full bg-secondary text-foreground flex items-center justify-center hover:bg-secondary/70"
                          aria-label="plus"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-lg font-bold text-foreground">{p.price} ₽</span>
                        <button
                          onClick={() => setOpenProduct(p)}
                          className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90"
                          aria-label="open product"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT cart */}
          <aside className="bg-card rounded-2xl border border-border p-5 shadow-[var(--shadow-card)] h-fit lg:sticky lg:top-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Корзина</h2>

            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10">
                <img
                  src={emptyCart}
                  alt="Пустая корзина"
                  className="w-40 h-40 object-contain"
                  loading="lazy"
                  width={160}
                  height={160}
                />
                <p className="mt-4 text-center text-muted-foreground text-base font-medium">
                  В вашей корзине<br />пока пусто
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map(({ product, count }) => (
                  <div key={product.id} className="flex items-center gap-3 p-2 rounded-xl bg-secondary/40">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                      loading="lazy"
                      width={48}
                      height={48}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {count} × {product.price} ₽
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {count * product.price} ₽
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="text-sm text-muted-foreground">Итого</span>
                  <span className="text-lg font-bold text-foreground">{cartTotal} ₽</span>
                </div>
                <button
                  onClick={() => {
                    sessionStorage.setItem(
                      `booking:${id}`,
                      JSON.stringify({
                        placeId: id,
                        placeName: place.name,
                        items: cartItems.map(({ product, count }) => ({ ...product, count })),
                      })
                    );
                    navigate(`/booking/${id}`);
                  }}
                  className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
                >
                  Забронировать
                </button>
              </div>
            )}

            <div className="mt-6 text-center">
              <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
                ← Вернуться к заведениям
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <ProductModal
        product={openProduct}
        onClose={() => setOpenProduct(null)}
        onAdd={(pid, q) => addQty(pid, q)}
      />
    </div>
  );
};

export default Place;
