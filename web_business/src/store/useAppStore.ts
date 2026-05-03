import { create } from "zustand";

export type RiskLevel = "Высокий" | "Средний" | "Низкий";
export type OfferStatus = "Опубликовано" | "Черновик";
export type OrderStatus = "Ожидает" | "Подтверждён" | "Выполнен" | "Отменён";

export interface ForecastItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  forecast: number;
  risk: RiskLevel;
}

export interface Offer {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  oldPrice: number;
  price: number;
  status: OfferStatus;
}

export interface Order {
  id: string;
  client: string;
  items: string;
  amount: number;
  minutesAgo: number;
  status: OrderStatus;
}

export interface SurpriseBoxItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  price: number;
}

interface AppState {
  forecast: ForecastItem[];
  offers: Offer[];
  orders: Order[];
  addOfferFromForecast: (item: ForecastItem) => void;
  publishOffer: (id: string) => void;
  removeOffer: (id: string) => void;
  updateOffer: (id: string, patch: Partial<Pick<Offer, "price" | "stock" | "oldPrice" | "name">>) => void;
  advanceOrder: (id: string) => void;
  cancelOrder: (id: string) => void;
  addOrder: (o: Omit<Order, "id" | "minutesAgo">) => void;
}

const initialForecast: ForecastItem[] = [
  { id: "f1", name: "Хлеб на закваске", sku: "P-1042", category: "Выпечка", stock: 48, forecast: 12, risk: "Высокий" },
  { id: "f2", name: "Греческий йогурт 500 г", sku: "P-1043", category: "Молочное", stock: 36, forecast: 18, risk: "Высокий" },
  { id: "f3", name: "Круассаны 6 шт.", sku: "P-1044", category: "Выпечка", stock: 30, forecast: 18, risk: "Средний" },
  { id: "f4", name: "Веган-ролл комбо", sku: "P-1045", category: "Готовая еда", stock: 22, forecast: 8, risk: "Высокий" },
  { id: "f5", name: "Сет холодных супов", sku: "P-1046", category: "Готовая еда", stock: 14, forecast: 12, risk: "Средний" },
  { id: "f6", name: "Пакет фруктового салата", sku: "P-1047", category: "Готовая еда", stock: 26, forecast: 40, risk: "Низкий" },
  { id: "f7", name: "Пекарский сюрприз-пакет", sku: "P-1048", category: "Выпечка", stock: 18, forecast: 14, risk: "Средний" },
];

const initialOffers: Offer[] = [
  { id: "o1", name: "Хлеб на закваске", sku: "P-1042", category: "Выпечка", stock: 48, oldPrice: 400, price: 240, status: "Черновик" },
  { id: "o2", name: "Греческий йогурт 500 г", sku: "P-1043", category: "Молочное", stock: 36, oldPrice: 400, price: 280, status: "Опубликовано" },
  { id: "o3", name: "Круассаны 6 шт.", sku: "P-1044", category: "Выпечка", stock: 30, oldPrice: 400, price: 260, status: "Опубликовано" },
  { id: "o4", name: "Веган-ролл комбо", sku: "P-1045", category: "Готовая еда", stock: 22, oldPrice: 400, price: 240, status: "Черновик" },
];

const initialOrders: Order[] = [
  { id: "10284", client: "Анна Смирнова", items: "Средиземноморский боул ×2", amount: 1480, minutesAgo: 2, status: "Ожидает" },
  { id: "10283", client: "Иван Петров", items: "Суши-сет «Закат»", amount: 1500, minutesAgo: 8, status: "Подтверждён" },
  { id: "10282", client: "Мария Соколова", items: "Пекарский сюрприз-пакет ×3", amount: 1800, minutesAgo: 14, status: "Выполнен" },
  { id: "10281", client: "Тимур Богданов", items: "Паста от шефа, микс", amount: 1450, minutesAgo: 22, status: "Выполнен" },
  { id: "10280", client: "Сара Хан", items: "Веган-ролл комбо", amount: 1200, minutesAgo: 31, status: "Отменён" },
  { id: "10279", client: "Лука Вебер", items: "Средиземноморский боул", amount: 1240, minutesAgo: 44, status: "Выполнен" },
  { id: "10278", client: "Елена Романова", items: "Греческий йогурт ×4", amount: 1120, minutesAgo: 60, status: "Подтверждён" },
];

export const useAppStore = create<AppState>((set) => ({
  forecast: initialForecast,
  offers: initialOffers,
  orders: initialOrders,
  addOfferFromForecast: (item) =>
    set((state) => {
      if (state.offers.some((o) => o.sku === item.sku)) return state;
      const newOffer: Offer = {
        id: `o${Date.now()}`,
        name: item.name,
        sku: item.sku,
        category: item.category,
        stock: item.stock,
        oldPrice: 400,
        price: 240,
        status: "Черновик",
      };
      return { offers: [newOffer, ...state.offers] };
    }),
  publishOffer: (id) =>
    set((state) => ({
      offers: state.offers.map((o) => (o.id === id ? { ...o, status: "Опубликовано" } : o)),
    })),
  removeOffer: (id) =>
    set((state) => ({ offers: state.offers.filter((o) => o.id !== id) })),
  updateOffer: (id, patch) =>
    set((state) => ({
      offers: state.offers.map((o) => (o.id === id ? { ...o, ...patch } : o)),
    })),
  advanceOrder: (id) =>
    set((state) => ({
      orders: state.orders.map((o) => {
        if (o.id !== id) return o;
        if (o.status === "Ожидает") return { ...o, status: "Подтверждён" };
        if (o.status === "Подтверждён") return { ...o, status: "Выполнен" };
        return o;
      }),
    })),
  cancelOrder: (id) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id && o.status !== "Выполнен" ? { ...o, status: "Отменён" } : o
      ),
    })),
  addOrder: (o) =>
    set((state) => ({
      orders: [
        { ...o, id: String(10285 + state.orders.length), minutesAgo: 0 },
        ...state.orders,
      ],
    })),
}));
