"use client";
import { useCartStore } from "@/store/useCartStore";
import { useEffect, useState } from "react";

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, getTotalPrice } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const handleWA = () => {
    let msg = `*PESANAN WINGS MAN*\n`;
    msg += `--------------------------\n`;
    cartItems.forEach((item, i) => {
      msg += `${i + 1}. *${item.name}* (${item.quantity}x)\n`;
    });
    msg += `--------------------------\n`;
    msg += `*TOTAL: Rp ${getTotalPrice().toLocaleString('id-ID')}*`;
    
    const phone = "6282341657788"; 
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Jika keranjang ditutup atau belum mounted, jangan tampilkan
  if (!isCartOpen || !mounted) return null;

  return (
    /* Container utama: Di pojok kanan, tanpa overlay, z-index tinggi */
    <div className="fixed top-24 right-6 z-[999] w-full max-w-[320px] animate-in fade-in slide-in-from-right-4 duration-300">
      
      {/* Card Keranjang */}
      <div className="bg-[#0A0A0A] border border-yellow-400/30 rounded-[2rem] shadow-2xl shadow-yellow-400/5 flex flex-col max-h-[70vh]">
        
        {/* Header Kecil */}
        <div className="p-5 border-b border-white/5 flex justify-between items-center bg-yellow-400 rounded-t-[2rem]">
          <h2 className="text-xs font-black text-black uppercase tracking-widest italic">Pesanan Anda</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-black/50 hover:text-black font-bold text-xs"
          >
            TUTUP
          </button>
        </div>

        {/* List Item (Scrollable jika banyak) */}
        <div className="flex-grow overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {cartItems.length === 0 ? (
            <p className="text-[10px] text-gray-500 text-center py-10 uppercase tracking-widest">Kosong</p>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/5">
                <div className="flex-grow pr-2">
                  <p className="text-white font-bold text-[10px] uppercase truncate">{item.name}</p>
                  <p className="text-yellow-400 font-black text-[10px]">{item.quantity}x</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Summary & Tombol WA */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-white/[0.02] border-t border-white/5 rounded-b-[2rem]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-gray-500 uppercase font-bold">Total</span>
              <span className="text-lg font-black text-yellow-400 tracking-tighter">
                Rp {getTotalPrice().toLocaleString('id-ID')}
              </span>
            </div>
            <button 
              onClick={handleWA}
              className="w-full bg-white text-black py-3 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-yellow-400 transition-all active:scale-95"
            >
              Pesan Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;