import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import { Header } from "@/components/Header";

interface OrderRecord {
  id: string;
  createdAt: string;
  placeName: string;
  type: string;
  details?: string;
  total: number;
}

const Orders = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("orders");
      setOrders(raw ? JSON.parse(raw) : []);
    } catch {
      setOrders([]);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-[900px] mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
          <ClipboardList className="w-6 h-6" />
          История заказов
        </h1>

        {orders.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-10 shadow-[var(--shadow-card)] text-center">
            <p className="text-muted-foreground">У вас пока нет заказов</p>
            <Link
              to="/"
              className="mt-6 inline-flex h-11 px-5 items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Перейти к заведениям
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <div
                key={o.id}
                className="bg-card rounded-2xl border border-border p-4 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{o.placeName}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{o.type}</p>
                    {o.details && (
                      <p className="text-xs text-muted-foreground mt-1">{o.details}</p>
                    )}
                    <p className="text-[11px] text-muted-foreground mt-2">
                      {new Date(o.createdAt).toLocaleString("ru-RU")}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-foreground shrink-0">{o.total} ₽</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
