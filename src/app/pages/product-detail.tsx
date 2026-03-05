import { useState } from "react";
import { Star, ShoppingCart, MessageCircle, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useParams, Link } from "react-router";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

export function ProductDetail() {
  const { id } = useParams();
  const productId = parseInt(id || "1");
  
  // CRITICAL: Find product directly from centralized data
  const product = products.find(p => p.id === productId);

  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedAroma, setSelectedAroma] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Debug info
  console.log("=== PRODUCT DETAIL DEBUG ===");
  console.log("URL ID:", id);
  console.log("Parsed ID:", productId);
  console.log("Found Product:", product);
  console.log("Total Products Available:", products.length);

  if (!product) {
    return (
      <div className="min-h-screen bg-white pt-16 flex items-center justify-center">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-red-600 mb-4">❌ PRODUK TIDAK DITEMUKAN</h2>
          <p className="text-gray-600 mb-2">ID yang dicari: <strong>{productId}</strong></p>
          <p className="text-gray-600 mb-4">Total produk tersedia: <strong>{products.length}</strong></p>
          <Link to="/retail" className="text-blue-600 underline">← Kembali ke Katalog</Link>
        </div>
      </div>
    );
  }

  const images = [product.image, product.image, product.image, product.image];

  const handleZoomToggle = () => {
    console.log("Zoom clicked, current state:", isZoomed);
    setIsZoomed(!isZoomed);
  };

  const handlePrevImage = () => {
    console.log("Previous image clicked");
    setCurrentImage((currentImage - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    console.log("Next image clicked");
    setCurrentImage((currentImage + 1) % images.length);
  };

  const handleAddToCart = () => {
    console.log("Add to cart clicked");
    try {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        size: selectedSize,
        aroma: selectedAroma,
        image: product.image
      });
      alert(`✅ ${product.name} ditambahkan ke keranjang!`);
    } catch (error) {
      console.error("Cart error:", error);
      alert("❌ Gagal menambahkan ke cart");
    }
  };

  const handleWhatsApp = () => {
    console.log("WhatsApp clicked");
    try {
      const message = `Saya ingin memesan:\n\nProduk: ${product.name}\nSize: ${selectedSize || 'Standard'}\n${selectedAroma ? `Aroma: ${selectedAroma}\n` : ''}Jumlah: ${quantity}\nTotal: Rp ${(product.price * quantity).toLocaleString('id-ID')}`;
      const url = `https://wa.link/oiu0jb?text=${encodeURIComponent(message)}`;
      console.log("Opening WhatsApp:", url);
      window.open(url, '_blank');
    } catch (error) {
      console.error("WhatsApp error:", error);
      alert("❌ Gagal membuka WhatsApp");
    }
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="container mx-auto px-6 py-12">
        {/* Debug Banner */}
        <div className="bg-green-100 border border-green-400 p-4 rounded mb-6">
          <p className="font-bold">✅ PRODUK DITEMUKAN:</p>
          <p>ID: {product.id} | Nama: {product.name} | Kategori: {product.categoryDisplay}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <div className="relative mb-6 bg-gray-100 rounded-lg overflow-hidden aspect-square">
              <div 
                className="w-full h-full flex items-center justify-center cursor-pointer p-8"
                onClick={handleZoomToggle}
              >
                <img
                  src={images[currentImage]}
                  alt={product.name}
                  className={`max-w-full max-h-full object-contain transition-transform duration-300 ${isZoomed ? 'scale-150' : 'scale-100'}`}
                />
              </div>

              {/* Zoom Button */}
              <button 
                onClick={handleZoomToggle}
                className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-200 z-10"
              >
                {isZoomed ? <ZoomOut size={24} /> : <ZoomIn size={24} />}
              </button>

              {/* Close Zoom */}
              {isZoomed && (
                <button 
                  onClick={() => setIsZoomed(false)}
                  className="absolute top-4 left-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-200 z-10"
                >
                  <X size={24} />
                </button>
              )}

              {/* Navigation */}
              <button 
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-200 z-10"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-200 z-10"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`aspect-square rounded border-2 overflow-hidden ${currentImage === idx ? 'border-blue-600' : 'border-gray-300'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="text-sm text-orange-600 font-medium">{product.categoryDisplay}</span>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
              <span className="text-gray-500">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="text-4xl font-bold text-blue-900 mb-2">
                Rp {product.price.toLocaleString('id-ID')}
              </div>
              {product.originalPrice > 0 && (
                <div className="flex items-center gap-3">
                  <span className="text-xl text-gray-500 line-through">
                    Rp {product.originalPrice.toLocaleString('id-ID')}
                  </span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                </div>
              )}
            </div>

            {/* Size */}
            {product.sizes.length > 0 && (
              <div className="mb-6">
                <label className="block font-bold mb-3">Size</label>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-lg border-2 font-medium transition ${
                        selectedSize === size 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'border-gray-300 hover:border-blue-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Aroma */}
            {product.aromas.length > 0 && (
              <div className="mb-6">
                <label className="block font-bold mb-3">Aroma</label>
                <div className="flex gap-2 flex-wrap">
                  {product.aromas.map(aroma => (
                    <button
                      key={aroma}
                      onClick={() => setSelectedAroma(aroma)}
                      className={`px-6 py-3 rounded-lg border-2 font-medium transition ${
                        selectedAroma === aroma 
                          ? 'bg-orange-600 text-white border-orange-600' 
                          : 'border-gray-300 hover:border-orange-600'
                      }`}
                    >
                      {aroma}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className="block font-bold mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 font-bold text-xl"
                >
                  −
                </button>
                <input 
                  type="number" 
                  value={quantity} 
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} 
                  className="w-20 text-center border-2 border-gray-300 rounded-lg px-3 py-2 font-bold text-xl"
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 font-bold text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleWhatsApp}
                className="flex-1 bg-green-600 text-white py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-green-700 font-bold text-lg shadow-lg"
              >
                <MessageCircle size={24} />
                Order via WhatsApp
              </button>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 text-white py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 font-bold text-lg shadow-lg"
              >
                <ShoppingCart size={24} />
                Add to Cart
              </button>
            </div>

            {/* Description */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-3">Deskripsi Produk</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
