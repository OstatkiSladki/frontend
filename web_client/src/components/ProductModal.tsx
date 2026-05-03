import { X, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";

export interface ProductDetails {
  id: string;
  name: string;
  weight: string;
  price: number;
  image: string;
  ingredients?: string;
  nutrition?: { kcal: number; protein: number; fat: number; carbs: number };
}

interface Props {
  product: ProductDetails | null;
  onClose: () => void;
  onAdd: (id: string, qty: number) => void;
}

export const ProductModal = ({ product, onClose, onAdd }: Props) => {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    if (product) {
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }
  }, [product, onClose]);

  if (!product) return null;

  const n = product.nutrition ?? { kcal: 196, protein: 3, fat: 12, carbs: 57 };
  const ingredients =
    product.ingredients ??
    "Кардамон, бананы, сахар, растительное масло, соль, ванильный сахар, мука пшеничная, разрыхлитель теста, овсяная крупа, вода, мука миндальная";

  return (
    <div
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-background rounded-2xl p-8 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="close"
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground"
        >
          <X className="w-8 h-8" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-md object-contain drop-shadow-xl"
              loading="lazy"
              width={500}
              height={500}
            />
          </div>

          <div>
            <div className="flex items-baseline gap-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">{product.name}</h2>
              <span className="text-muted-foreground text-sm">{product.weight}</span>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <span className="text-3xl font-bold text-foreground">{product.price} ₽</span>

              <div className="flex items-center bg-[hsl(30_15%_75%)] rounded-full h-11 px-2">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-foreground hover:opacity-70"
                  aria-label="minus"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold text-foreground">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-foreground hover:opacity-70"
                  aria-label="plus"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => {
                  onAdd(product.id, qty);
                  onClose();
                }}
                className="h-11 px-8 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Добавить
              </button>
            </div>

            <p className="mt-6 text-sm text-foreground/80 leading-relaxed max-w-md">
              {ingredients}
            </p>

            <div className="mt-8 grid grid-cols-4 gap-6 max-w-sm">
              {[
                { label: "ккал", value: n.kcal },
                { label: "белки", value: n.protein },
                { label: "жиры", value: n.fat },
                { label: "углеводы", value: n.carbs },
              ].map((it) => (
                <div key={it.label}>
                  <p className="text-xs font-semibold text-foreground">{it.label}</p>
                  <p className="text-base text-foreground mt-1">{it.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
