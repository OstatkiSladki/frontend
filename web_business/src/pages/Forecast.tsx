import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useAppStore, RiskLevel, ForecastItem } from "@/store/useAppStore";
import { StatusPill } from "@/components/ui-custom/StatusPill";
import { ChevronRight, Filter, X, Plus, AlertOctagon } from "lucide-react";
import { toast } from "sonner";

const tabs: ("Все" | RiskLevel)[] = ["Все", "Высокий", "Средний", "Низкий"];

const Forecast = () => {
  const { forecast, addOfferFromForecast } = useAppStore();
  const [active, setActive] = useState<(typeof tabs)[number]>("Все");

  // Surprise-box modal
  const [boxOpen, setBoxOpen] = useState(false);
  const [boxItems, setBoxItems] = useState<ForecastItem[]>([]);
  const [boxName, setBoxName] = useState("Название сюрприз бокса");
  const [size, setSize] = useState<"S" | "L" | "M">("S");

  // Single item modal
  const [single, setSingle] = useState<ForecastItem | null>(null);
  const [singleQty, setSingleQty] = useState(48);

  const filtered = useMemo(
    () => (active === "Все" ? forecast : forecast.filter((f) => f.risk === active)),
    [active, forecast]
  );

  const highRiskItems = useMemo(() => forecast.filter((f) => f.risk === "Высокий"), [forecast]);
  const lossEstimate = highRiskItems.reduce((sum, i) => sum + (i.stock - i.forecast) * 50, 0);

  const riskVariant = (r: RiskLevel) => (r === "Высокий" ? "high" : r === "Средний" ? "mid" : "low");

  const openBox = () => {
    setBoxItems(forecast.filter((f) => f.risk === "Высокий").slice(0, 4));
    setBoxName("Название сюрприз бокса");
    setSize("S");
    setBoxOpen(true);
  };

  const openSingle = (item: ForecastItem) => {
    setSingle(item);
    setSingleQty(item.stock);
  };

  const sizeCounts: Record<"S" | "L" | "M", string> = { S: "2–3 позиции", L: "4–5 позиций", M: "6+ позиций" };
  const totalPrice = boxItems.length * 400;
  const finalPrice = Math.round(totalPrice * 1.2);

  const publishBox = () => {
    boxItems.forEach((i) => addOfferFromForecast(i));
    toast.success(`Сюрприз-бокс «${boxName}» опубликован`);
    setBoxOpen(false);
  };

  const publishSingle = () => {
    if (!single) return;
    addOfferFromForecast(single);
    toast.success(`Предложение «${single.name}» опубликовано`);
    setSingle(null);
  };

  return (
    <AppLayout title="Прогноз" subtitle="Прогнозируемый спрос и текущие остатки на ближайшие 24 часа">
      {highRiskItems.length > 0 && (
        <div className="bg-[hsl(48_100%_88%)] border border-[hsl(45_85%_72%)]/60 rounded-3xl p-5 mb-6 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-[hsl(35_95%_55%)]/15 grid place-items-center text-[hsl(28_85%_45%)]">
              <AlertOctagon size={22} />
            </div>
            <div>
              <div className="text-lg font-bold text-foreground">
                {highRiskItems.length} товаров с высоким риском списания
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Оценочная стоимость: ₽{lossEstimate.toLocaleString("ru")} · Создайте «сюрприз-пакеты», чтобы вернуть до 70%.
              </div>
            </div>
          </div>
          <button
            onClick={openBox}
            className="bg-gradient-primary text-primary-foreground rounded-full px-7 py-3 text-sm font-semibold shadow-glow inline-flex items-center gap-2 hover:opacity-95"
          >
            Сгенерировать <ChevronRight size={16} />
          </button>
        </div>
      )}

      <div className="bg-surface border border-border/60 rounded-3xl p-6 shadow-card">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-muted/60 rounded-full p-1">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setActive(t)}
                  className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
                    active === t ? "bg-surface shadow-soft text-foreground" : "text-muted-foreground"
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-base text-foreground">
                <th className="py-4 px-2 font-bold">Товар</th>
                <th className="py-4 px-2 font-bold">Категория</th>
                <th className="py-4 px-2 font-bold">Остаток</th>
                <th className="py-4 px-2 font-bold">Прогноз спроса</th>
                <th className="py-4 px-2 font-bold">Риск</th>
                <th className="py-4 px-2 font-bold text-right">Действие</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => {
                const diff = f.stock - f.forecast;
                return (
                  <tr
                    key={f.id}
                    onClick={() => openSingle(f)}
                    className="border-t border-border/60 hover:bg-muted/30 transition cursor-pointer"
                  >
                    <td className="py-5 px-2">
                      <div className="font-bold text-[15px]">{f.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{f.sku}</div>
                    </td>
                    <td className="py-5 px-2 text-sm text-foreground/80">{f.category}</td>
                    <td className="py-5 px-2 font-bold text-[15px]">{f.stock}</td>
                    <td className="py-5 px-2">
                      <span className="font-bold text-[15px] mr-2">{f.forecast}</span>
                      {diff > 0 && (
                        <span className="text-rose-500 text-sm">+{diff} избыток</span>
                      )}
                      {diff < 0 && (
                        <span className="text-emerald-600 text-sm">{diff} дефицит</span>
                      )}
                    </td>
                    <td className="py-5 px-2">
                      <StatusPill variant={riskVariant(f.risk)} dot={false}>{f.risk}</StatusPill>
                    </td>
                    <td className="py-5 px-2 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addOfferFromForecast(f);
                          toast.success(`Предложение «${f.name}» создано`);
                        }}
                        className="px-5 py-2.5 rounded-full border border-border bg-surface text-sm font-medium hover:border-primary/50 hover:text-primary transition"
                      >
                        Создать предложение
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Surprise-box modal */}
      {boxOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/30 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-surface rounded-3xl shadow-card w-full max-w-2xl max-h-[92vh] flex flex-col p-5">
            <div className="flex items-start justify-between mb-3 gap-4 shrink-0">
              <input
                value={boxName}
                onChange={(e) => setBoxName(e.target.value)}
                className="text-xl font-bold bg-transparent outline-none w-full"
              />
              <button onClick={() => setBoxOpen(false)} className="h-8 w-8 grid place-items-center rounded-full hover:bg-muted shrink-0">
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-[1fr_110px_70px_70px_32px] text-xs font-semibold text-foreground mb-2 px-1 shrink-0">
              <span>Товар</span><span>Категория</span><span>Остаток</span><span>Цена</span><span></span>
            </div>
            <div className="space-y-2 mb-3 overflow-y-auto pr-1 flex-1 min-h-[80px] max-h-[28vh]">
              {boxItems.map((it) => (
                <div key={it.id} className="grid grid-cols-[1fr_110px_70px_70px_32px] items-center text-sm">
                  <div>
                    <div className="font-semibold leading-tight">{it.name}</div>
                    <div className="text-xs text-muted-foreground">{it.sku}</div>
                  </div>
                  <span className="text-foreground/80 text-sm">{it.category}</span>
                  <span className="font-semibold">{it.stock}</span>
                  <span className="font-semibold">400₽</span>
                  <button
                    onClick={() => setBoxItems((prev) => prev.filter((p) => p.id !== it.id))}
                    className="h-6 w-6 grid place-items-center rounded-md border border-border hover:border-destructive hover:text-destructive"
                    aria-label="Убрать"
                  >
                    <X size={11} />
                  </button>
                </div>
              ))}
              {boxItems.length === 0 && <p className="text-sm text-muted-foreground py-3 text-center">Добавьте товары</p>}
            </div>

            <div className="flex gap-2 mb-3 shrink-0">
              <button
                onClick={() => {
                  const next = forecast.find((f) => !boxItems.some((b) => b.id === f.id));
                  if (next) setBoxItems([...boxItems, next]);
                }}
                className="px-4 py-2 rounded-full border border-border text-sm font-medium inline-flex items-center gap-2 hover:border-primary/50"
              >
                <Plus size={14} /> Добавить товары
              </button>
              <button
                onClick={() => toast.success("Состав бокса пересобран")}
                className="px-5 py-2 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow"
              >
                Сгенерировать
              </button>
            </div>

            <div className="bg-muted/50 rounded-2xl p-3 grid grid-cols-3 gap-3 mb-3 shrink-0">
              <div>
                <div className="text-xs font-semibold mb-1">Размер</div>
                <div className="inline-flex bg-surface rounded-lg p-0.5 border border-border">
                  {(["S", "L", "M"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-2.5 py-0.5 text-xs rounded-md font-semibold ${size === s ? "bg-muted" : "text-muted-foreground"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="text-[10px] text-muted-foreground mt-1">{size} — {sizeCounts[size]}</div>
              </div>
              <div>
                <div className="text-xs font-semibold mb-1">Цена</div>
                <div className="text-xl font-bold text-primary">1400₽</div>
                <div className="text-[10px] text-muted-foreground">Предполагаемая</div>
              </div>
              <div>
                <div className="text-xs font-semibold mb-1">Комиссия</div>
                <div className="text-xl font-bold">20%</div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 mb-3 shrink-0">
              <div>
                <div className="text-sm font-bold mb-1">Окно готовности</div>
                <div className="inline-flex bg-muted/60 px-3 py-1.5 rounded-full text-xs">19:00–20:00</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Цена:</div>
                <div className="text-2xl font-bold">{finalPrice || 1680} ₽</div>
              </div>
            </div>

            <button
              onClick={publishBox}
              className="w-full bg-gradient-primary text-primary-foreground py-3 rounded-2xl font-semibold shadow-glow inline-flex items-center justify-center gap-2 shrink-0"
            >
              Опубликовать <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Single item modal */}
      {single && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/30 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-surface rounded-3xl shadow-card w-full max-w-xl p-7">
            <div className="flex items-start justify-between mb-5 gap-4 border-b border-border pb-4">
              <h3 className="text-2xl font-bold">{single.name}</h3>
              <button onClick={() => setSingle(null)} className="h-9 w-9 grid place-items-center rounded-full hover:bg-muted shrink-0 text-muted-foreground">
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-base font-semibold mb-2">Категория</div>
                <div className="text-foreground/80">{single.category}</div>
              </div>
              <div>
                <div className="text-base font-semibold mb-2">Остаток</div>
                <div className="text-foreground/80">{single.stock}</div>
              </div>
            </div>

            <div className="bg-muted/50 rounded-2xl p-5 grid grid-cols-3 gap-4 mb-6">
              <div>
                <div className="text-sm font-semibold mb-2">Количество</div>
                <input
                  type="number"
                  value={singleQty}
                  onChange={(e) => setSingleQty(Number(e.target.value))}
                  className="w-20 bg-transparent text-2xl font-bold outline-none"
                />
              </div>
              <div>
                <div className="text-sm font-semibold mb-2">Цена</div>
                <div className="text-2xl font-bold text-primary">1400₽</div>
              </div>
              <div>
                <div className="text-sm font-semibold mb-2">Комиссия сервиса</div>
                <div className="text-2xl font-bold">20%</div>
              </div>
            </div>

            <div className="text-right my-6">
              <div className="text-sm text-muted-foreground">Цена:</div>
              <div className="text-4xl font-bold">1680 ₽</div>
            </div>

            <button
              onClick={publishSingle}
              className="w-full bg-gradient-primary text-primary-foreground py-4 rounded-2xl font-semibold shadow-glow inline-flex items-center justify-center gap-2"
            >
              Опубликовать <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Forecast;
