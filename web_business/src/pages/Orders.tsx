import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useAppStore, OrderStatus } from "@/store/useAppStore";
import { StatusPill } from "@/components/ui-custom/StatusPill";
import { Filter, ChevronRight } from "lucide-react";
import { toast } from "sonner";

type Tab = "Все" | "Подтверждён" | "Отменён";
const tabs: Tab[] = ["Все", "Подтверждён", "Отменён"];

const Orders = () => {
  const { orders, advanceOrder } = useAppStore();
  const [active, setActive] = useState<Tab>("Все");

  const filtered = useMemo(() => {
    if (active === "Все") return orders;
    return orders.filter((o) => o.status === active);
  }, [active, orders]);

  const variantOf = (s: OrderStatus) => {
    if (s === "Ожидает") return "pending" as const;
    if (s === "Подтверждён") return "draft" as const;
    if (s === "Выполнен") return "done" as const;
    return "cancelled" as const;
  };

  const fmtTime = () => "19:00–20:00";

  return (
    <AppLayout title="Заказы" subtitle="Управляйте заказами клиентов в реальном времени">
      <div className="bg-surface border border-border/60 rounded-3xl p-6 shadow-card min-h-[80vh]">
        <div className="flex items-center gap-2 flex-wrap mb-6">
          <div className="flex items-center gap-1 bg-muted/60 rounded-full p-1">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
                  active === t ? "bg-surface shadow-soft" : "text-muted-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button className="px-4 py-2.5 text-sm font-medium rounded-full inline-flex items-center gap-2 border border-border bg-surface text-foreground/80 hover:border-primary/40">
            <Filter size={14} /> Категории
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-base text-foreground">
                <th className="py-4 px-2 font-bold">Заказ</th>
                <th className="py-4 px-2 font-bold">Клиент</th>
                <th className="py-4 px-2 font-bold">Сумма</th>
                <th className="py-4 px-2 font-bold">Сумма</th>
                <th className="py-4 px-2 font-bold">Время</th>
                <th className="py-4 px-2 font-bold">Статус</th>
                <th className="py-4 px-2 font-bold text-right">Действие</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-t border-border/60 hover:bg-muted/30 transition">
                  <td className="py-5 px-2 font-bold text-[15px]">#{o.id}</td>
                  <td className="py-5 px-2 text-[15px]">{o.client}</td>
                  <td className="py-5 px-2 text-foreground/80 text-[15px]">{o.items}</td>
                  <td className="py-5 px-2 font-bold text-[15px]">{o.amount}₽</td>
                  <td className="py-5 px-2 text-foreground/80 text-[15px]">{fmtTime()}</td>
                  <td className="py-5 px-2">
                    <StatusPill variant={variantOf(o.status)} dot={false}>{o.status}</StatusPill>
                  </td>
                  <td className="py-5 px-2 text-right">
                    {(o.status === "Ожидает" || o.status === "Подтверждён") ? (
                      <button
                        onClick={() => {
                          advanceOrder(o.id);
                          toast.success(`Заказ #${o.id} обновлён`);
                        }}
                        className="bg-gradient-primary text-primary-foreground rounded-full px-5 py-2.5 text-sm font-semibold shadow-glow inline-flex items-center gap-1.5"
                      >
                        В «выполнен» <ChevronRight size={14} />
                      </button>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
};

export default Orders;
