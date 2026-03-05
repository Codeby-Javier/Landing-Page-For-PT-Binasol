import { Link } from "react-router";
import { Trash2, ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Cart() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-16">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center py-20">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Keranjang Kosong</h2>
            <p className="text-gray-600 mb-8">Belum ada produk di keranjang Anda</p>
            <Link 
              to="/retail" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff751f] text-white rounded-lg font-medium hover:bg-[#e66a1c] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Lanjut Belanja
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalPrice = getTotalPrice();
  const whatsappMessage = items
    .map(item => `${item.name} (${item.size || 'Standard'}${item.aroma ? ', ' + item.aroma : ''}) x${item.quantity} = Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`)
    .join('%0A');
  const whatsappUrl = `https://wa.link/oiu0jb?text=Saya%20ingin%20memesan:%0A${whatsappMessage}%0A%0ATotal:%20Rp%20${totalPrice.toLocaleString('id-ID')}`;

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <Link to="/retail" className="inline-flex items-center gap-2 text-[#ff751f] hover:text-[#e66a1c] font-medium">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Belanja
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-4">
                <h2 className="text-xl font-bold text-white">Keranjang Belanja ({items.length} item)</h2>
              </div>

              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.aroma}`} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg bg-gray-100"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          {item.size && <span>{item.size}</span>}
                          {item.size && item.aroma && <span> • </span>}
                          {item.aroma && <span>{item.aroma}</span>}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded font-medium"
                            >
                              −
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded font-medium"
                            >
                              +
                            </button>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-[#ff751f]">
                              Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                            </div>
                            <div className="text-xs text-gray-500">
                              Rp {item.price.toLocaleString('id-ID')} x {item.quantity}
                            </div>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Ringkasan Pesanan</h3>
              
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({items.length} item)</span>
                  <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Ongkir</span>
                  <span className="text-green-600 font-medium">Gratis</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-[#ff751f]">Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>

              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mb-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.335 1.236-3.356 2.192-1.048 1.007-1.954 2.14-2.625 3.646-.735 1.656-1.047 3.51-.916 5.313.13 1.802.738 3.543 1.824 5.034 1.086 1.491 2.504 2.684 4.151 3.428 1.647.744 3.505 1.008 5.313.877 1.808-.13 3.549-.738 5.04-1.824 1.491-1.086 2.684-2.504 3.428-4.151.744-1.647 1.008-3.505.877-5.313-.13-1.808-.738-3.549-1.824-5.04-1.086-1.491-2.504-2.684-4.151-3.428-1.647-.744-3.505-1.008-5.313-.877z"/>
                </svg>
                Checkout via WhatsApp
              </a>

              <button 
                onClick={() => clearCart()}
                className="w-full py-2 border-2 border-gray-300 text-gray-700 hover:border-gray-400 rounded-lg font-medium transition-colors"
              >
                Kosongkan Keranjang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
