"use client";
import { useCartStore } from "@/store/useCartStore";

const MenuList = ({ products }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const setIsCartOpen = useCartStore((state) => state.setIsCartOpen);

  const getImageUrl = (driveLink) => {
    if (!driveLink) return "";
    const match = driveLink.match(/\/d\/([^/]+)/);
    const id = match ? match[1] : null;
    return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1000` : driveLink;
  };

  const handleAdd = (p) => {
    addToCart(p);
    setIsCartOpen(true); // Fitur: Langsung buka keranjang saat klik tambah
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">
          Our <span className="text-yellow-400">Signature</span>
        </h2>
        <div className="flex-grow h-[1px] bg-yellow-400/20"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group bg-[#0A0A0A] rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-yellow-400/30 transition-all duration-500 flex flex-col p-4">
            <div className="relative h-64 bg-[#111] rounded-[2rem] overflow-hidden mb-6">
              <img 
                src={getImageUrl(product.image_id)} 
                alt={product.name}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                onError={(e) => { e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTExIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZpbGw9IiM0NDQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4="; }}
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-yellow-400 text-black text-[10px] font-black uppercase rounded-md shadow-lg">
                  {product.category}
                </span>
              </div>
            </div>

            <div className="px-4 pb-4 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-white mb-2 uppercase italic">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-8 line-clamp-2 leading-relaxed">{product.description}</p>
              
              <div className="mt-auto flex justify-between items-center pt-6 border-t border-white/5">
                <span className="text-xl font-black text-yellow-400">Rp {product.price.toLocaleString('id-ID')}</span>
                <button 
                  onClick={() => handleAdd(product)}
                  className="bg-white text-black text-[10px] font-black px-6 py-3 rounded-full hover:bg-yellow-400 transition-all uppercase tracking-widest active:scale-95"
                >
                  Tambahkan
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuList;