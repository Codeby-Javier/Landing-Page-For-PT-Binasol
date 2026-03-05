import { Link, useLocation } from "react-router";
import { Film, ShoppingBag, HardHat, Camera, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import logo from "/src/asset/Logo PT Binasol.png";

export function Header() {
  const location = useLocation();
  const { items } = useCart();
  
  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="PT Binasol" className="w-10 h-10 rounded-lg object-cover" />
          <span className="text-xl font-bold text-orange-600">PT Binasol</span>
        </Link>
        
        <nav className="flex items-center gap-8">
          <Link 
            to="/film" 
            className={`flex items-center gap-2 transition-colors ${
              isActive("/film") 
                ? "text-[#ff751f] font-medium" 
                : "text-gray-700 hover:text-blue-900"
            }`}
          >
            <Film className="w-4 h-4" />
            Film
          </Link>
          <Link 
            to="/retail" 
            className={`flex items-center gap-2 transition-colors ${
              isActive("/retail") 
                ? "text-[#ff751f] font-medium" 
                : "text-gray-700 hover:text-blue-900"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Retail
          </Link>
          <Link 
            to="/construction" 
            className={`flex items-center gap-2 transition-colors ${
              isActive("/construction") 
                ? "text-[#ff751f] font-medium" 
                : "text-gray-700 hover:text-blue-900"
            }`}
          >
            <HardHat className="w-4 h-4" />
            Construction
          </Link>
          <Link 
            to="/photography" 
            className={`flex items-center gap-2 transition-colors ${
              isActive("/photography") 
                ? "text-[#ff751f] font-medium" 
                : "text-gray-700 hover:text-blue-900"
            }`}
          >
            <Camera className="w-4 h-4" />
            Fotografi
          </Link>
          <Link 
            to="/cart" 
            className="relative flex items-center gap-2 text-gray-700 hover:text-blue-900 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}