import { Clock } from "lucide-react";
import { useState } from "react";
import { Stars } from "./Stars";
import surpriseBag from "@/assets/surprise-bag.jpg";

export interface SurpriseBox {
  name: string;
  address: string;
  hours: string;
  tags: string[];
  logoBg: string;
  logoText: string;
  logoColor?: string;
  price: number;
}

const sizes = ["S", "M", "L"] as const;
const sizeHints: Record<(typeof sizes)[number], string> = {
  S: "S — 2–3 порции",
  M: "M — 4–5 порций",
  L: "L — 6+ порций",
};
const fillings = ["сладкое", "несладкое", "смешанное"];
const restrictions = ["без рыбы", "без мяса", "без орехов"];
const additions = ["с напитком", "с кофе", "десертный бокс"];
const times = ["19:00–20:00", "20:00–21:00", "21:00–22:00"];

export const SurpriseBoxCard = ({ box }: { box: SurpriseBox }) => {
  const [size, setSize] = useState<(typeof sizes)[number]>("S");
  const [filling, setFilling] = useState<string>(fillings[1]);
  const [restriction, setRestriction] = useState<string>(restrictions[0]);
  const [addition, setAddition] = useState<string>(additions[2]);
  const [time, setTime] = useState<string>(times[0]);

  const priceMultiplier = size === "S" ? 1 : size === "M" ? 1.5 : 2;
  const finalPrice = Math.round(box.price * priceMultiplier);

  return (
    <div className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)] p-4">
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-[10px] font-bold border border-border"
          style={{ backgroundColor: box.logoBg, color: box.logoColor ?? "#fff" }}
        >
          {box.logoText}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-[15px]">{box.name}</h3>
          <p className="text-xs text-muted-foreground">{box.address}</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          {box.hours}
        </div>
      </div>

      <div className="flex items-center justify-between mt-3">
        <Stars rating={5} size={13} />
        <div className="flex gap-1.5">
          {box.tags.map((t) => (
            <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="rounded-xl overflow-hidden bg-secondary">
          <img src={surpriseBag} alt="Сюрприз бокс" className="w-full h-full object-cover aspect-square" loading="lazy" width={300} height={300} />
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Размер</span>
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`w-6 h-6 rounded-md text-[11px] font-semibold transition-colors ${
                  size === s ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
                }`}
              >
                {s}
              </button>
            ))}
            <span className="text-muted-foreground ml-1 text-[10px]">{sizeHints[size]}</span>
          </div>

          <h4 className="font-semibold text-foreground text-[13px]">Сюрприз бокс «{box.logoText}»</h4>

          <div>
            <p className="text-muted-foreground mb-1.5">Настройки</p>
            <div className="flex flex-wrap gap-1.5">
              {fillings.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilling(f)}
                  className={`px-2 py-1 rounded-full text-[11px] transition-colors ${
                    filling === f ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/70"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-muted-foreground mb-1.5">Ограничения</p>
            <div className="flex flex-wrap gap-1.5">
              {restrictions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRestriction(r)}
                  className={`px-2 py-1 rounded-full text-[11px] transition-colors ${
                    restriction === r ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/70"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-muted-foreground mb-1.5">Дополнения</p>
            <div className="flex flex-wrap gap-1.5">
              {additions.map((a) => (
                <button
                  key={a}
                  onClick={() => setAddition(a)}
                  className={`px-2 py-1 rounded-full text-[11px] transition-colors ${
                    addition === a ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/70"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-muted-foreground mb-1.5">Выберите время</p>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full h-9 rounded-lg bg-secondary px-3 text-[12px] text-foreground border-none focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {times.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="flex items-baseline justify-end gap-2 pt-2">
            <span className="text-xs text-muted-foreground">Цена:</span>
            <span className="text-2xl font-bold text-foreground">{finalPrice} ₽</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          const order = {
            id: `order_${Date.now()}`,
            createdAt: new Date().toISOString(),
            placeName: box.name,
            type: "Сюрприз бокс",
            details: `${size} · ${filling} · ${restriction} · ${addition} · ${time}`,
            total: finalPrice,
          };
          const raw = localStorage.getItem("orders");
          const list = raw ? JSON.parse(raw) : [];
          list.unshift(order);
          localStorage.setItem("orders", JSON.stringify(list));
          window.dispatchEvent(new Event("orders:updated"));
        }}
        className="w-full mt-4 h-11 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
      >
        Забронировать за {finalPrice} ₽
        <span className="w-5 h-5 rounded-full bg-primary-foreground/20 flex items-center justify-center text-[12px]">›</span>
      </button>
    </div>
  );
};
