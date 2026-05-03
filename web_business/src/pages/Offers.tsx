import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useAppStore, Offer } from "@/store/useAppStore";
import { StatusPill } from "@/components/ui-custom/StatusPill";
import { Filter, Pencil, X, ChevronRight } from "lucide-react";
import { toast } from "sonner";

type Tab = "Все" | "Опубликовано" | "Черновик";
const tabs: Tab[] = ["Все", "Опубликовано", "Черновик"];

const Offers = () => {
  const { offers, publishOffer, removeOffer, updateOffer } = useAppStore();
  const [active, setActive] = useState<Tab>("Все");
  const [editing, setEditing] = useState<Offer | null>(null);
  const [editPrice, setEditPrice] = useState(0);
  const [editStock, setEditStock] = useState(0);

  const filtered = useMemo(
    () => (active === "Все" ? offers : offers.filter((o) => o.status === active)),
    [active, offers]
  );
  const publishedCount = offers.filter((o) => o.status === "Опубликовано").length;

  const openEdit = (o: Offer) => {
    setEditing(o);
    setEditPrice(o.price);
    setEditStock(o.stock);
  };

  const saveEdit = () => {
    if (!editing) return;
    updateOffer(editing.id, { price: editPrice, stock: editStock });
    toast.success(`«${editing.name}» обновлено`);
    setEditing(null);
  };

  return (
    <AppLayout title="Предложения" subtitle="Управляйте опубликованными офферами и черновиками">
      <div className="inline-flex items-center gap-6 bg-surface border border-border/50 rounded-3xl px-6 py-4 shadow-soft mb-6">
        <span className="text-base font-semibold">Опубликованы</span>
        <span className="text-2xl font-bold">{publishedCount}</span>
      </div>

      <div className="bg-surface border border-border/50 rounded-3xl p-6 shadow-card">
        <div className="flex items-center gap-1 bg-muted/60 rounded-full p-1 mb-6 w-fit">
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
          <button className="ml-2 px-4 py-2 text-sm font-medium rounded-full inline-flex items-center gap-2 text-muted-foreground">
            <Filter size={14} /> Категории
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-3 px-2 font-semibold">Товар</th>
                <th className="py-3 px-2 font-semibold">Категория</th>
                <th className="py-3 px-2 font-semibold">Остаток</th>
                <th className="py-3 px-2 font-semibold">Цена до</th>
                <th className="py-3 px-2 font-semibold">Цена</th>
                <th className="py-3 px-2 font-semibold">Статус</th>
                <th className="py-3 px-2 font-semibold text-right">Действие</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-t border-border/60 hover:bg-muted/30 transition">
                  <td className="py-4 px-2">
                    <div className="font-semibold text-sm">{o.name}</div>
                    <div className="text-xs text-muted-foreground">{o.sku}</div>
                  </td>
                  <td className="py-4 px-2 text-sm text-muted-foreground">{o.category}</td>
                  <td className="py-4 px-2 font-semibold">{o.stock}</td>
                  <td className="py-4 px-2 text-muted-foreground line-through">{o.oldPrice}₽</td>
                  <td className="py-4 px-2 font-semibold">{o.price}₽</td>
                  <td className="py-4 px-2">
                    <StatusPill variant={o.status === "Опубликовано" ? "done" : "draft"} dot={false}>
                      {o.status}
                    </StatusPill>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex items-center justify-end gap-2">
                      {o.status === "Черновик" && (
                        <button
                          onClick={() => {
                            publishOffer(o.id);
                            toast.success("Опубликовано");
                          }}
                          className="bg-gradient-primary text-primary-foreground rounded-full px-4 py-2 text-sm font-semibold shadow-glow inline-flex items-center gap-1.5"
                        >
                          Опубликовать <ChevronRight size={14} />
                        </button>
                      )}
                      <button
                        onClick={() => openEdit(o)}
                        className="h-9 w-9 grid place-items-center rounded-lg border border-border hover:border-primary/40 hover:text-primary"
                        aria-label="Изменить"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => removeOffer(o.id)}
                        className="h-9 w-9 grid place-items-center rounded-lg border border-border hover:border-destructive hover:text-destructive"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/30 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-surface rounded-3xl shadow-card w-full max-w-md p-7">
            <div className="flex items-start justify-between mb-5 gap-4 border-b border-border pb-4">
              <div>
                <h3 className="text-xl font-bold">{editing.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{editing.sku}</p>
              </div>
              <button
                onClick={() => setEditing(null)}
                className="h-9 w-9 grid place-items-center rounded-full hover:bg-muted shrink-0 text-muted-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Цена, ₽</span>
                <input
                  type="number"
                  min={0}
                  value={editPrice}
                  onChange={(e) => setEditPrice(Number(e.target.value))}
                  className="w-full bg-muted/40 border border-border rounded-xl px-4 py-3 text-lg font-bold outline-none focus:border-primary"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Количество</span>
                <input
                  type="number"
                  min={0}
                  value={editStock}
                  onChange={(e) => setEditStock(Number(e.target.value))}
                  className="w-full bg-muted/40 border border-border rounded-xl px-4 py-3 text-lg font-bold outline-none focus:border-primary"
                />
              </label>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setEditing(null)}
                className="flex-1 py-3 rounded-2xl border border-border font-semibold hover:bg-muted/50"
              >
                Отмена
              </button>
              <button
                onClick={saveEdit}
                className="flex-1 bg-gradient-primary text-primary-foreground py-3 rounded-2xl font-semibold shadow-glow"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Offers;
