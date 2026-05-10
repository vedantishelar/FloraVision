"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Plant } from "./data/plants";

type Props = {
  plant: Plant;
  index?: number;
};

export default function PlantCard({ plant, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="plant-card-glow rounded-3xl flex flex-col cursor-pointer group overflow-visible"
      style={{
        background: "rgba(14,22,14,0.85)",
        border: "1px solid rgba(255,255,255,0.08)",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        position: "relative",
      }}
    >
      {/* Plant Image — overflows top like reference design */}
      <div
        className="relative w-full"
        style={{ height: "200px", overflow: "visible" }}
      >
        <div
          className="absolute"
          style={{ inset: 0, top: "-20px" }}
        >
          <Image
            src={plant.image}
            alt={plant.name}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Info */}
      <div
        className="px-5 pb-5 pt-2 flex flex-col gap-1"
        style={{ marginTop: "12px" }}
      >
        <h3
          className="text-white font-semibold leading-snug"
          style={{ fontSize: "1rem" }}
        >
          {plant.name}
        </h3>
        <p
          className="leading-relaxed line-clamp-3"
          style={{ color: "rgba(180,200,180,0.65)", fontSize: "0.8rem" }}
        >
          {plant.description}
        </p>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-white font-bold" style={{ fontSize: "1rem" }}>
            {plant.price}
          </span>
          <button className="cart-icon-btn" aria-label="Add to cart">
            <ShoppingCart size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}