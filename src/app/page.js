import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Categories from "@/components/home/Categories";
import FeaturedShoes from "@/components/home/FeaturedShoes";

export default function Home() {
  return (
    <div>
      <Navbar />

      <Hero />

      <Categories />

      <FeaturedShoes />
    </div>
  );
}
