import { useState } from "react";
import { Star, ShoppingCart, MessageCircle, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useParams, Link } from "react-router";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

export function Retail() {
  const { id } = useParams();
  const productId = parseInt(id || "1");
  const product = products.find(p => p.id === productId);

  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedAroma, setSelectedAroma] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen bg-white pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Produk tidak ditemukan (ID: {productId})</h2>
          <Link to="/retail" className="text-blue-600 mt-4 inline-block">Kembali</Link>
        </div>
      </div>
    );
  }

  const images = [product.image, product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <div className="relative mb-6 bg-gray-100 rounded-lg overflow-hidden aspect-square">
              <div 
                className="w-full h-full flex items-center justify-center cursor-pointer"
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <img
                  src={images[currentImage]}
                  alt={product.name}
                  className={`max-w-full max-h-full object-contain transition-transform ${isZoomed ? 'scale-150' : 'scale-100'}`}
                />
              </div>

              {/* Zoom Button */}
              <button 
                onClick={() => setIsZoomed(!isZoomed)}
                className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100"
              >
                {isZoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
              </button>

              {/* Close Zoom */}
              {isZoomed && (
                <button 
                  onClick={() => setIsZoomed(false)}
                  className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              )}

              {/* Navigation */}
              <button 
                onClick={() => setCurrentImage((currentImage - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setCurrentImage((currentImage + 1) % images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`aspect-square rounded border-2 ${currentImage === idx ? 'border-blue-600' : 'border-gray-300'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.categoryDisplay}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span>{product.rating} ({product.reviews})</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="text-3xl font-bold">Rp {product.price.toLocaleString('id-ID')}</div>
              {product.originalPrice > 0 && (
                <div className="text-gray-500 line-through">Rp {product.originalPrice.toLocaleString('id-ID')}</div>
              )}
            </div>

            {/* Size */}
            {product.sizes.length > 0 && (
              <div className="mb-4">
                <label className="block font-medium mb-2">Size</label>
                <div className="flex gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded border ${selectedSize === size ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Aroma */}
            {product.aromas.length > 0 && (
              <div className="mb-4">
                <label className="block font-medium mb-2">Aroma</label>
                <div className="flex gap-2 flex-wrap">
                  {product.aromas.map(aroma => (
                    <button
                      key={aroma}
                      onClick={() => setSelectedAroma(aroma)}
                      className={`px-4 py-2 rounded border ${selectedAroma === aroma ? 'bg-orange-600 text-white border-orange-600' : 'border-gray-300'}`}
                    >
                      {aroma}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="block font-medium mb-2">Quantity</label>
              <div className="flex items-center gap-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-1 border">−</button>
                <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} className="w-12 text-center border px-2 py-1" />
                <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-1 border">+</button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => {
                  const msg = `Saya ingin memesan ${product.name} (${selectedSize || 'Standard'}${selectedAroma ? ', ' + selectedAroma : ''}) x${quantity} = Rp ${(product.price * quantity).toLocaleString('id-ID')}`;
                  window.open(`https://wa.link/oiu0jb?text=${encodeURIComponent(msg)}`, '_blank');
                }}
                className="flex-1 bg-green-600 text-white py-3 rounded flex items-center justify-center gap-2 hover:bg-green-700"
              >
                <MessageCircle size={20} />
                WhatsApp
              </button>
              <button
                onClick={() => {
                  addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity,
                    size: selectedSize,
                    aroma: selectedAroma,
                    image: product.image
                  });
                  alert('Ditambahkan ke cart!');
                }}
                className="flex-1 bg-blue-600 text-white py-3 rounded flex items-center justify-center gap-2 hover:bg-blue-700"
              >
                <ShoppingCart size={20} />
                Cart
              </button>
            </div>

            {/* Description */}
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="font-bold mb-2">Deskripsi</h3>
              <p className="text-sm text-gray-600">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
