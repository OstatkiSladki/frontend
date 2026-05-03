import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Minus, Plus, ChevronDown } from "lucide-react";
import { Header } from "@/components/Header";
import { SurpriseBoxCard, type SurpriseBox } from "@/components/SurpriseBoxCard";
import { PaymentModal } from "@/components/PaymentModal";
import { toast } from "@/hooks/use-toast";

interface BookingItem {
  id: string;
  name: string;
  weight: string;
  price: number;
  image: string;
  count: number;
}

interface BookingPayload {
  placeName: string;
  placeId: string;
  items: BookingItem[];
}

const surpriseBoxes: SurpriseBox[] = [
  { name: "кафе «КЕКС»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#1a1a1a", logoText: "K·E·K·C", price: 1200 },
  { name: "кафе «Surf coffee»", address: "Пушкинская ул., 168/78", hours: "07:00–00:00", tags: ["Выпечка", "Сэндвичи"], logoBg: "#fff", logoText: "SURF", logoColor: "#1a1a1a", price: 1200 },
];

const times = ["19:00–20:00", "20:00–21:00", "21:00–22:00"];

const Booking = () => {
  const { id = "keks" } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<BookingPayload | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [time, setTime] = useState(times[0]);
  const [payOpen, setPayOpen] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem(`booking:${id}`);
    if (!raw) {
      navigate(`/place/${id}`);
      return;
    }
    const parsed: BookingPayload = JSON.parse(raw);
    setData(parsed);
    setCounts(Object.fromEntries(parsed.items.map((i) => [i.id, i.count])));
  }, [id, navigate]);

  const items = useMemo(() => {
    if (!data) return [];
    return data.items
      .map((i) => ({ ...i, count: counts[i.id] ?? 0 }))
      .filter((i) => i.count > 0);
  }, [data, counts]);

  const goods = items.reduce((s, i) => s + i.price * i.count, 0);
  const fee = items.length > 0 ? 29 : 0;
  const total = goods + fee;

  const setQty = (pid: string, delta: number) =>
    setCounts((c) => ({ ...c, [pid]: Math.max(0, (c[pid] ?? 0) + delta) }));

  if (!data) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-[1280px] mx-auto px-6 py-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
          {/* LEFT: order details */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-[var(--shadow-card)]">
            <h1 className="text-2xl font-bold text-foreground">{data.placeName}</h1>

            <h2 className="text-lg font-semibold text-foreground mt-6">Условия получения</h2>

            <div className="grid grid-cols-2 gap-4 mt-3 max-w-xl">
              <div>
                <label className="text-xs text-muted-foreground">Выберите время</label>
                <div className="relative mt-1">
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-10 rounded-full bg-secondary px-4 pr-9 text-sm text-foreground border border-border appearance-none focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    {times.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Адрес</label>
                <div className="mt-1 h-10 rounded-full bg-secondary px-4 flex items-center text-sm text-foreground border border-border">
                  Пушкинская ул., 168/78
                </div>
              </div>
            </div>

            <h2 className="text-lg font-semibold text-foreground mt-8">Ваш заказ</h2>

            {items.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">Корзина пуста</p>
            ) : (
              <div className="mt-3 space-y-3">
                {items.map((i) => (
                  <div
                    key={i.id}
                    className="flex items-center gap-4 p-3 rounded-2xl border border-border bg-card"
                  >
                    <img
                      src={i.image}
                      alt={i.name}
                      className="w-16 h-16 rounded-xl object-cover bg-secondary/50"
                      loading="lazy"
                      width={64}
                      height={64}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground">{i.name}</p>
                      <p className="mt-1">
                        <span className="text-2xl font-bold text-foreground">
                          {i.price * i.count} ₽
                        </span>
                        <span className="ml-2 text-xs text-muted-foreground">{i.weight}</span>
                      </p>
                    </div>
                    <div className="flex items-center bg-[hsl(30_15%_75%)] rounded-full h-10 px-2">
                      <button
                        onClick={() => setQty(i.id, -1)}
                        className="w-8 h-8 flex items-center justify-center text-foreground hover:opacity-70"
                        aria-label="minus"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold text-foreground">
                        {i.count}
                      </span>
                      <button
                        onClick={() => setQty(i.id, 1)}
                        className="w-8 h-8 flex items-center justify-center text-foreground hover:opacity-70"
                        aria-label="plus"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <Link to={`/place/${id}`} className="text-xs text-muted-foreground hover:text-foreground">
                ← Вернуться в заведение
              </Link>
            </div>
          </div>

          {/* RIGHT: summary */}
          <aside className="bg-card rounded-2xl border border-border p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-6">
            <h2 className="text-xl font-bold text-foreground">Что в цене</h2>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-foreground">Товары в заказе</span>
                <span className="text-foreground">{goods} ₽</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground">Сервисный сбор</span>
                <span className="text-foreground">{fee} ₽</span>
              </div>
            </div>

            <div className="mt-6 text-right">
              <p className="text-xs text-muted-foreground">Цена:</p>
              <p className="text-3xl font-bold text-foreground">{total} ₽</p>
            </div>

            <button
              disabled={items.length === 0}
              onClick={() => setPayOpen(true)}
              className="w-full mt-5 h-12 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              Оплатить
            </button>
          </aside>
        </div>

        {/* Suggest surprise box */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Попробуйте Сюрприз бокс</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {surpriseBoxes.map((b, i) => (
              <SurpriseBoxCard key={i} box={b} />
            ))}
          </div>
        </section>
      </main>

      <PaymentModal
        open={payOpen}
        onClose={() => setPayOpen(false)}
        total={total}
        onSuccess={() => {
          const order = {
            id: `order_${Date.now()}`,
            createdAt: new Date().toISOString(),
            placeName: data.placeName,
            type: "Заказ",
            details: `${items.reduce((s, i) => s + i.count, 0)} товара(ов) · ${time}`,
            total,
          };
          const raw = localStorage.getItem("orders");
          const list = raw ? JSON.parse(raw) : [];
          list.unshift(order);
          localStorage.setItem("orders", JSON.stringify(list));
          window.dispatchEvent(new Event("orders:updated"));
          sessionStorage.removeItem(`booking:${id}`);
          toast({ title: "Заказ забронирован", description: `Заберите в ${time}` });
          navigate(`/place/${id}`);
        }}
      />
    </div>
  );
};

export default Booking;
