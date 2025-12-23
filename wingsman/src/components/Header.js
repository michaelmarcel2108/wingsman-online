"use client";
import { useEffect, useState } from 'react';
import { useCartStore } from "@/store/useCartStore";

const Header = () => {
  const [mounted, setMounted] = useState(false);
  
  // Ambil cartItems langsung agar Header reaktif terhadap perubahan
  const cartItems = useCartStore((state) => state.cartItems);
  const setIsCartOpen = useCartStore((state) => state.setIsCartOpen);

  // Hitung total item secara real-time di sini
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-[100] bg-black/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <span className="text-xl font-black text-white italic uppercase tracking-tighter">
          WINGS<span className="text-yellow-400">MAN</span>
        </span>

        <button 
          onClick={() => setIsCartOpen(true)}
          className="bg-yellow-400 text-black px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-lg active:scale-95"
        >
          {/* Gunakan variabel totalItems yang sudah dihitung */}
          Keranjang ({mounted ? totalItems : 0})
        </button>
      </div>
    </header>
  );
};

export default Header;