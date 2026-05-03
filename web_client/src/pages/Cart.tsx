import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import emptyCart from "@/assets/empty-cart.png";

const Cart = () => {
  // Aggregate any active bookings stashed in sessionStorage
  const drafts: { key: string; placeId: string; placeName: string; total: number; count: number }[] = [];
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    if (!key || !key.startsWith("booking:")) continue;
    try {
      const v = JSON.parse(sessionStorage.getItem(key) || "{}");
      if (!v.items?.length) continue;
      const total = v.items.reduce(
        (s: number, it: { price: number; count: number }) => s + it.price * it.count,
        0
      );
      const count = v.items.reduce((s: number, it: { count: number }) => s + it.count, 0);
      drafts.push({ key, placeId: v.placeId, placeName: v.placeName, total, count });
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-[1280px] mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-foreground mb-6">Корзина</h1>

        {drafts.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-10 shadow-[var(--shadow-card)] flex flex-col items-center">
            <img
              src={emptyCart}
              alt="Пустая корзина"
              className="w-48 h-48 object-contain"
              width={192}
              height={192}
            />
            <p className="mt-4 text-muted-foreground text-center">
              В вашей корзине пока пусто
            </p>
            <Link
              to="/"
              className="mt-6 h-11 px-5 inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Перейти к заведениям
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {drafts.map((d) => (
              <Link
                key={d.key}
                to={`/place/${d.placeId}`}
                className="block bg-card rounded-2xl border border-border p-4 shadow-[var(--shadow-card)] hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{d.placeName}</p>
                    <p className="text-xs text-muted-foreground">{d.count} товара(ов)</p>
                  </div>
                  <span className="text-lg font-bold text-foreground">{d.total} ₽</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
