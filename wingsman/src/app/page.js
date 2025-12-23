import { getSheetData } from '@/lib/googleSheets';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import MenuList from '@/components/MenuList';
import CartDrawer from '@/components/CartDrawer';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const rawData = await getSheetData();
  
  const products = rawData ? rawData.slice(1).map((item) => ({
    id: item[0],
    name: item[1] || "Menu",
    category: item[2] || "Wings",
    price: Number(item[3]) || 0,
    description: item[5] || "",
    image_id: item[6] || "", 
  })) : [];

  return (
    <main className="bg-black min-h-screen">
      <Header />
      <HeroSection />
      <MenuList products={products} />
      <CartDrawer />
      <footer className="py-20 bg-black border-t border-white/5 text-center">
        <span className="text-xl font-black text-white italic tracking-tighter">WINGS<span className="text-yellow-400">MAN</span></span>
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.4em] mt-4">&copy; 2025 Wingsman Singaraja</p>
      </footer>
    </main>
  );
}