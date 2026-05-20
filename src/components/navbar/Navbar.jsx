"use client";

import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-800 sticky top-0 bg-black/80 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl">
          StepLoop
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/">Home</Link>

          <Link href="/explore">Explore</Link>

          <Link href="/sell">Sell</Link>
        </div>

        <div className="flex gap-2">
          <Button variant="ghost" size="icon">
            <Search size={20} />
          </Button>

          <Button variant="ghost" size="icon">
            <ShoppingBag size={20} />
          </Button>

          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
