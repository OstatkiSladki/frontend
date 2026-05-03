import logoFull from "@/assets/logo-full-transparent.png";

const Logo = () => (
  <img
    src={logoFull}
    alt="Остатки Сладки"
    className="h-32 w-auto object-contain select-none"
    draggable={false}
  />
);

export default Logo;
