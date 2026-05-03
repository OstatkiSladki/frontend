import { useState } from "react";
import { X, CreditCard, Check } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  total: number;
  onSuccess?: () => void;
}

export const PaymentModal = ({ open, onClose, total, onSuccess }: PaymentModalProps) => {
  const [method, setMethod] = useState<"card" | "sbp" | "applepay">("card");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  if (!open) return null;

  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const valid =
    method !== "card" ||
    (number.replace(/\s/g, "").length === 16 &&
      expiry.length === 5 &&
      cvc.length === 3 &&
      name.trim().length > 1);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || status !== "idle") return;
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        onSuccess?.();
        onClose();
        setStatus("idle");
      }, 1400);
    }, 1200);
  };

  const handleBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && status === "idle") onClose();
  };

  return (
    <div
      onClick={handleBackdrop}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
    >
      <div className="bg-card w-full max-w-md rounded-3xl shadow-2xl border border-border overflow-hidden">
        {status === "success" ? (
          <div className="p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/15 mx-auto flex items-center justify-center">
              <Check className="w-8 h-8 text-primary" strokeWidth={3} />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-foreground">Оплата прошла</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Заказ забронирован. Заберите его в выбранное время.
            </p>
            <p className="mt-4 text-3xl font-bold text-foreground">{total} ₽</p>
          </div>
        ) : (
          <form onSubmit={handlePay}>
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <h3 className="text-xl font-bold text-foreground">Оплата</h3>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full hover:bg-secondary flex items-center justify-center text-muted-foreground"
                aria-label="Закрыть"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6">
              <div className="rounded-2xl bg-secondary p-4 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">К оплате</span>
                <span className="text-2xl font-bold text-foreground">{total} ₽</span>
              </div>
            </div>

            <div className="px-6 mt-5">
              <div className="grid grid-cols-3 gap-2 p-1 rounded-full bg-secondary">
                {(
                  [
                    { id: "card", label: "Карта" },
                    { id: "sbp", label: "СБП" },
                    { id: "applepay", label: "Apple Pay" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`h-9 rounded-full text-sm font-medium transition-colors ${
                      method === m.id
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-6 mt-5 space-y-3">
              {method === "card" && (
                <>
                  <div>
                    <label className="text-xs text-muted-foreground">Номер карты</label>
                    <div className="relative mt-1">
                      <input
                        inputMode="numeric"
                        value={number}
                        onChange={(e) => setNumber(formatCard(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        className="w-full h-11 rounded-xl bg-secondary px-4 pr-10 text-sm text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                      <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-muted-foreground">Срок</label>
                      <input
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/ГГ"
                        className="w-full h-11 rounded-xl bg-secondary px-4 text-sm text-foreground border border-border mt-1 focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground">CVC</label>
                      <input
                        inputMode="numeric"
                        type="password"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                        placeholder="•••"
                        className="w-full h-11 rounded-xl bg-secondary px-4 text-sm text-foreground border border-border mt-1 focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">Имя на карте</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value.toUpperCase())}
                      placeholder="IVAN IVANOV"
                      className="w-full h-11 rounded-xl bg-secondary px-4 text-sm text-foreground border border-border mt-1 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                </>
              )}

              {method === "sbp" && (
                <div className="rounded-2xl border border-border p-5 text-center">
                  <p className="text-sm text-foreground font-medium">Оплата через СБП</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    После нажатия «Оплатить» откроется ваш банк
                  </p>
                </div>
              )}

              {method === "applepay" && (
                <div className="rounded-2xl border border-border p-5 text-center">
                  <p className="text-sm text-foreground font-medium">Apple Pay</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Подтвердите оплату на устройстве
                  </p>
                </div>
              )}
            </div>

            <div className="px-6 pt-5 pb-6">
              <button
                type="submit"
                disabled={!valid || status !== "idle"}
                className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {status === "processing" ? "Обработка…" : `Оплатить ${total} ₽`}
              </button>
              <p className="mt-3 text-[11px] text-muted-foreground text-center">
                Нажимая «Оплатить», вы соглашаетесь с условиями сервиса
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
