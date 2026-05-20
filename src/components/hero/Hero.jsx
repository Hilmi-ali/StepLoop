"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
text-5xl
font-bold
leading-tight"
          >
            Temukan Sepatu Bekas Berkualitas di StepLoop
          </motion.h1>

          <p
            className="
text-zinc-400
mt-6"
          >
            Jual, beli, dan temukan sneaker favoritmu dengan mudah.
          </p>

          <div className="flex gap-4 mt-8">
            <Button>Explore</Button>

            <Button variant="outline">Jual Sekarang</Button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            className="
rounded-3xl
w-full
h-[450px]
object-cover"
          />
        </div>
      </div>
    </section>
  );
}
