import { Outlet } from "react-router";
import { Header } from "./header";
import { CartProvider } from "../context/CartContext";

export function Root() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <Header />
        <Outlet />
      </div>
    </CartProvider>
  );
}
