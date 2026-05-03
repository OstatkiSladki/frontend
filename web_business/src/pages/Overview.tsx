import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Box, DollarSign, Receipt, Leaf, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

type Period = "7д" | "30д" | "90д";

const statsByPeriod: Record<Period, { label: string; value: string; delta: string; up: boolean; icon: any; color: string }[]> = {
  "7д": [
    { label: "Продано наборов", value: "320", delta: "+5%", up: true, icon: Box, color: "from-fuchsia-400 to-fuchsia-500" },
    { label: "Общая выручка", value: "38 тыс. ₽", delta: "-3%", up: false, icon: DollarSign, color: "from-orange-400 to-orange-500" },
    { label: "Средний чек", value: "620 ₽", delta: "+4%", up: true, icon: Receipt, color: "from-blue-400 to-blue-500" },
    { label: "Спасено от списания", value: "85 кг", delta: "+1%", up: true, icon: Leaf, color: "from-emerald-400 to-emerald-500" },
  ],
  "30д": [
    { label: "Продано наборов", value: "1280", delta: "+12%", up: true, icon: Box, color: "from-fuchsia-400 to-fuchsia-500" },
    { label: "Общая выручка", value: "150 тыс. ₽", delta: "-10%", up: false, icon: DollarSign, color: "from-orange-400 to-orange-500" },
    { label: "Средний чек", value: "650 ₽", delta: "+8%", up: true, icon: Receipt, color: "from-blue-400 to-blue-500" },
    { label: "Спасено от списания", value: "342 кг", delta: "+2%", up: true, icon: Leaf, color: "from-emerald-400 to-emerald-500" },
  ],
  "90д": [
    { label: "Продано наборов", value: "3850", delta: "+18%", up: true, icon: Box, color: "from-fuchsia-400 to-fuchsia-500" },
    { label: "Общая выручка", value: "470 тыс. ₽", delta: "+6%", up: true, icon: DollarSign, color: "from-orange-400 to-orange-500" },
    { label: "Средний чек", value: "680 ₽", delta: "+11%", up: true, icon: Receipt, color: "from-blue-400 to-blue-500" },
    { label: "Спасено от списания", value: "1024 кг", delta: "+9%", up: true, icon: Leaf, color: "from-emerald-400 to-emerald-500" },
  ],
};

const revenueByPeriod: Record<Period, { d: string; v: number }[]> = {
  "7д": [
    { d: "Пн", v: 152 },
    { d: "Вт", v: 160 },
    { d: "Ср", v: 175 },
    { d: "Чт", v: 150 },
    { d: "Пт", v: 130 },
    { d: "Сб", v: 190 },
    { d: "Вс", v: 230 },
  ],
  "30д": [
    { d: "1", v: 120 }, { d: "5", v: 145 }, { d: "10", v: 180 }, { d: "15", v: 160 },
    { d: "20", v: 200 }, { d: "25", v: 220 }, { d: "30", v: 250 },
  ],
  "90д": [
    { d: "Янв", v: 380 }, { d: "Фев", v: 420 }, { d: "Мар", v: 510 },
    { d: "Апр", v: 470 }, { d: "Май", v: 560 }, { d: "Июн", v: 640 },
  ],
};

const hoursData = [
  { h: "08", a: 200, b: 280 },
  { h: "10", a: 230, b: 310 },
  { h: "12", a: 180, b: 240 },
  { h: "14", a: 290, b: 360 },
  { h: "16", a: 440, b: 510 },
  { h: "18", a: 360, b: 430 },
  { h: "20", a: 300, b: 360 },
  { h: "22", a: 220, b: 280 },
];

const topSales = [
  { n: "01", name: "Средиземноморский боул", sold: 342, rev: "410 400₽", pct: "46%", color: "bg-emerald-100 text-emerald-700" },
  { n: "02", name: "Суши-сет «Закат»", sold: 286, rev: "321 750₽", pct: "36%", color: "bg-cyan-100 text-cyan-700" },
  { n: "03", name: "Пекарский сюрприз-пакет", sold: 218, rev: "163 500₽", pct: "26%", color: "bg-amber-100 text-amber-700" },
  { n: "04", name: "Паста от шефа, микс", sold: 174, rev: "195 750₽", pct: "16%", color: "bg-pink-100 text-pink-700" },
  { n: "05", name: "Боул с курицей терияки", sold: 152, rev: "152 000₽", pct: "14%", color: "bg-violet-100 text-violet-700" },
  { n: "06", name: "Пицца-ассорти", sold: 140, rev: "168 000₽", pct: "13%", color: "bg-rose-100 text-rose-700" },
  { n: "07", name: "Завтрак «Энерджи»", sold: 128, rev: "89 600₽", pct: "11%", color: "bg-sky-100 text-sky-700" },
  { n: "08", name: "Десерт-сет «Сладкий час»", sold: 110, rev: "77 000₽", pct: "9%", color: "bg-pink-100 text-pink-700" },
  { n: "09", name: "Греческий салат гранд", sold: 98, rev: "68 600₽", pct: "8%", color: "bg-emerald-100 text-emerald-700" },
  { n: "10", name: "Бургер-комбо XL", sold: 84, rev: "92 400₽", pct: "7%", color: "bg-amber-100 text-amber-700" },
];

const outsiders = [
  { n: "01", name: "Веган-ролл комбо", sold: 12 },
  { n: "02", name: "Сет холодных супов", sold: 8 },
  { n: "03", name: "Пакет фруктового салата", sold: 0 },
  { n: "04", name: "Тарт с тунцом", sold: 5 },
  { n: "05", name: "Смузи-набор «Детокс»", sold: 4 },
  { n: "06", name: "Хумус-плато", sold: 3 },
  { n: "07", name: "Сэндвич с индейкой", sold: 2 },
  { n: "08", name: "Овощной киш", sold: 1 },
];

const Overview = () => {
  const [statsPeriod, setStatsPeriod] = useState<Period>("30д");
  const [revPeriod, setRevPeriod] = useState<Period>("7д");
  const [hover, setHover] = useState<{ i: number; x: number; y: number; v: number } | null>(null);
  const [hoverHour, setHoverHour] = useState<number | null>(null);

  const stats = statsByPeriod[statsPeriod];
  const weekData = revenueByPeriod[revPeriod];
  const maxWeek = useMemo(() => Math.max(...weekData.map((d) => d.v)), [weekData]);
  const maxHour = Math.max(...hoursData.map((d) => d.b));

  const points = useMemo(() => {
    return weekData.map((d, i) => {
      const x = 40 + (i * 620) / (weekData.length - 1);
      const y = 240 - (d.v / maxWeek) * 180;
      return { x, y, v: d.v, d: d.d };
    });
  }, [weekData, maxWeek]);

  return (
    <AppLayout title="Обзор" subtitle="Вторник, 21 апреля · обновлено 2 мин назад">
      <div className="flex justify-center mb-6">
        <div className="bg-surface border border-border rounded-full p-1 flex shadow-soft">
          {(["7д", "30д", "90д"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setStatsPeriod(p)}
              className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
                statsPeriod === p ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {p === "7д" ? "Последние 7 дней" : p === "30д" ? "Последние 30 дней" : "Последние 90 дней"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface rounded-3xl p-6 shadow-card border border-border/50">
            <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center mb-6 shadow-soft`}>
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
            <div className="text-3xl font-bold mt-1">{s.value}</div>
            <div className={`mt-3 inline-flex items-center gap-1 text-xs font-medium ${s.up ? "text-emerald-600" : "text-red-500"}`}>
              {s.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {s.delta} {s.up ? "увеличение" : "снижение"} по сравнению с прошлым периодом
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 bg-surface rounded-3xl p-6 shadow-card border border-border/50">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold">Выручка</h3>
              <p className="text-sm text-muted-foreground">Фильтр по периоду — наведите на точку для деталей</p>
            </div>
            <div className="bg-muted rounded-full p-1 flex">
              {(["7д", "30д", "90д"] as Period[]).map((t) => (
                <button
                  key={t}
                  onClick={() => { setRevPeriod(t); setHover(null); }}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-full transition ${
                    revPeriod === t ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="relative h-[280px]">
            <svg viewBox="0 0 700 280" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                </linearGradient>
              </defs>
              {weekData.map((_, i) => {
                const y = 40 + (i * 200) / 4;
                return <line key={i} x1="0" x2="700" y1={y} y2={y} stroke="hsl(var(--border))" strokeDasharray="3 3" />;
              })}
              {(() => {
                const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                const area = `${path} L ${points[points.length - 1].x} 260 L ${points[0].x} 260 Z`;
                return (
                  <>
                    <path d={area} fill="url(#areaGrad)" />
                    <path d={path} stroke="hsl(var(--primary))" strokeWidth="2.5" fill="none" />
                    {points.map((p, i) => (
                      <g key={i}>
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="14"
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={() => setHover({ i, x: p.x, y: p.y, v: p.v })}
                          onMouseLeave={() => setHover(null)}
                        />
                        <circle cx={p.x} cy={p.y} r={hover?.i === i ? 7 : 5} fill="white" stroke="hsl(var(--primary))" strokeWidth="2.5" pointerEvents="none" />
                      </g>
                    ))}
                  </>
                );
              })()}
            </svg>
            {hover && (
              <div
                className="absolute pointer-events-none -translate-x-1/2 -translate-y-full bg-foreground text-background text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap"
                style={{ left: `${(hover.x / 700) * 100}%`, top: `${(hover.y / 280) * 100}%`, marginTop: -8 }}
              >
                {weekData[hover.i].d}: {hover.v} тыс. ₽
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 flex justify-between px-10 text-xs text-muted-foreground">
              {weekData.map((d, i) => (
                <span key={i}>{d.d}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-3xl p-6 shadow-card border border-border/50">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-xl font-bold">Продажи по часам</h3>
              <p className="text-sm text-muted-foreground">Пик: 18:00–20:00</p>
            </div>
            <button className="text-muted-foreground"><MoreHorizontal size={18} /></button>
          </div>

          <div className="relative h-[300px] mt-4">
            {(() => {
              const W = 520, H = 280, PAD_L = 48, PAD_R = 16, PAD_T = 16, PAD_B = 30;
              const innerW = W - PAD_L - PAD_R;
              const innerH = H - PAD_T - PAD_B;
              const niceMax = Math.ceil(maxHour / 100) * 100;
              const ticks = 5;
              const slot = innerW / hoursData.length;
              const barW = 11;
              const gap = 3;
              return (
                <>
                  <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                    <defs>
                      <linearGradient id="barSales" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#F97316" stopOpacity="1" />
                        <stop offset="100%" stopColor="#F97316" stopOpacity="0.55" />
                      </linearGradient>
                      <linearGradient id="barPlan" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.35" />
                      </linearGradient>
                    </defs>
                    {Array.from({ length: ticks + 1 }).map((_, i) => {
                      const y = PAD_T + (i * innerH) / ticks;
                      const val = Math.round(niceMax - (i * niceMax) / ticks);
                      return (
                        <g key={i}>
                          <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="hsl(var(--border))" strokeDasharray="2 3" opacity="0.7" />
                          <text x={PAD_L - 8} y={y + 3} textAnchor="end" className="fill-muted-foreground" fontSize="10">
                            {val} тыс.
                          </text>
                        </g>
                      );
                    })}
                    {hoursData.map((d, i) => {
                      const cx = PAD_L + slot * i + slot / 2;
                      const xA = cx - barW - gap / 2;
                      const xB = cx + gap / 2;
                      const hA = Math.max((d.a / niceMax) * innerH, barW);
                      const hB = Math.max((d.b / niceMax) * innerH, barW);
                      const yA = PAD_T + innerH - hA;
                      const yB = PAD_T + innerH - hB;
                      const active = hoverHour === i;
                      return (
                        <g key={d.h}
                           onMouseEnter={() => setHoverHour(i)}
                           onMouseLeave={() => setHoverHour(null)}
                           className="cursor-pointer">
                          <rect x={cx - barW - gap / 2 - 4} y={PAD_T} width={barW * 2 + gap + 8} height={innerH} fill="transparent" />
                          <rect x={xA} y={yA} width={barW} height={hA} rx={barW / 2} fill="url(#barSales)" opacity={active ? 1 : 0.95} />
                          <rect x={xB} y={yB} width={barW} height={hB} rx={barW / 2} fill="url(#barPlan)" opacity={active ? 1 : 0.95} />
                          <text x={cx} y={H - 10} textAnchor="middle" className="fill-muted-foreground" fontSize="11">{d.h}</text>
                        </g>
                      );
                    })}
                  </svg>
                  {hoverHour !== null && (() => {
                    const cx = PAD_L + slot * hoverHour + slot / 2;
                    const d = hoursData[hoverHour];
                    const yTop = PAD_T + innerH - (Math.max(d.a, d.b) / niceMax) * innerH;
                    return (
                      <div
                        className="absolute pointer-events-none -translate-x-1/2 -translate-y-full bg-foreground text-background text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap"
                        style={{ left: `${(cx / W) * 100}%`, top: `${(yTop / H) * 100}%`, marginTop: -8 }}
                      >
                        {d.h}:00 · продажи {d.a}, план {d.b}
                      </div>
                    );
                  })()}
                </>
              );
            })()}
          </div>
          <div className="flex items-center gap-4 text-xs mt-3">
            <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: "#F97316" }} />Продажи</span>
            <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: "#FDBA74" }} />План</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Dialog>
          <DialogTrigger asChild>
            <button className="text-left bg-surface rounded-3xl p-6 shadow-card border border-border/50 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">Топ продаж</h3>
                  <p className="text-sm text-muted-foreground">Лучшие предложения недели</p>
                </div>
                <span className="text-sm font-semibold text-primary">Смотреть все</span>
              </div>
              <div className="grid grid-cols-[40px_1fr_120px_80px] text-xs text-muted-foreground px-2 mb-2">
                <span>#</span><span>Позиция</span><span className="text-right">Доход</span><span className="text-right">Процент</span>
              </div>
              {topSales.slice(0, 4).map((t) => (
                <div key={t.n} className="grid grid-cols-[40px_1fr_120px_80px] items-center px-2 py-3 border-t border-border/60">
                  <span className="text-muted-foreground text-sm">{t.n}</span>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.sold} продано</div>
                  </div>
                  <span className="text-right font-semibold">{t.rev}</span>
                  <span className={`justify-self-end px-3 py-1 rounded-full text-xs font-semibold ${t.color}`}>{t.pct}</span>
                </div>
              ))}
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Топ продаж — все позиции</DialogTitle>
            </DialogHeader>
            <ScrollArea className="h-[60vh] pr-4">
              <div className="grid grid-cols-[40px_1fr_120px_80px] text-xs text-muted-foreground px-2 mb-2 sticky top-0 bg-background py-2">
                <span>#</span><span>Позиция</span><span className="text-right">Доход</span><span className="text-right">Процент</span>
              </div>
              {topSales.map((t) => (
                <div key={t.n} className="grid grid-cols-[40px_1fr_120px_80px] items-center px-2 py-3 border-t border-border/60">
                  <span className="text-muted-foreground text-sm">{t.n}</span>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.sold} продано</div>
                  </div>
                  <span className="text-right font-semibold">{t.rev}</span>
                  <span className={`justify-self-end px-3 py-1 rounded-full text-xs font-semibold ${t.color}`}>{t.pct}</span>
                </div>
              ))}
            </ScrollArea>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <button className="text-left bg-surface rounded-3xl p-6 shadow-card border border-border/50 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">Аутсайдеры</h3>
                  <p className="text-sm text-muted-foreground">Стоит изменить цену или объединить</p>
                </div>
                <span className="text-sm font-semibold text-primary">Смотреть все</span>
              </div>
              <div className="grid grid-cols-[40px_1fr_100px] text-xs text-muted-foreground px-2 mb-2">
                <span>#</span><span>Позиция</span><span></span>
              </div>
              {outsiders.slice(0, 3).map((t) => (
                <div key={t.n} className="grid grid-cols-[40px_1fr_100px] items-center px-2 py-4 border-t border-border/60">
                  <span className="text-muted-foreground text-sm">{t.n}</span>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.sold} продано</div>
                  </div>
                  <span className="justify-self-end text-sm font-semibold text-primary">Изменить</span>
                </div>
              ))}
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Аутсайдеры — все позиции</DialogTitle>
            </DialogHeader>
            <ScrollArea className="h-[60vh] pr-4">
              <div className="grid grid-cols-[40px_1fr_100px] text-xs text-muted-foreground px-2 mb-2 sticky top-0 bg-background py-2">
                <span>#</span><span>Позиция</span><span></span>
              </div>
              {outsiders.map((t) => (
                <div key={t.n} className="grid grid-cols-[40px_1fr_100px] items-center px-2 py-4 border-t border-border/60">
                  <span className="text-muted-foreground text-sm">{t.n}</span>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.sold} продано</div>
                  </div>
                  <button className="justify-self-end text-sm font-semibold text-primary hover:underline">Изменить</button>
                </div>
              ))}
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default Overview;
