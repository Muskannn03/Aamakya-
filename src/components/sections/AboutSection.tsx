"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-14 lg:py-20 bg-beige/45 border-y border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-offwhite border border-forest/15 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#D9AD45]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-forest">
              About Us
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-[1.12]">
            Technology With Purpose. Innovation With Impact.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-forest/80 leading-relaxed">
            We combine creativity, technology, and strategy to build digital
            solutions that simplify operations and drive business growth.
          </p>
        </motion.div>

        {/* Architectural Bento Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01 - Who We Are (Featured Dark Forest Block) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 relative p-8 sm:p-10 rounded-2xl bg-forest text-beige overflow-hidden flex flex-col justify-between min-h-[260px] shadow-md"
          >
            <div className="absolute inset-0 bg-tech-grid-light opacity-30 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-sage">
                01 / Identity
              </span>
              <span className="w-8 h-[1px] bg-sage/60" />
            </div>
            <div className="relative z-10 mt-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-beige">
                Who We Are
              </h3>
              <p className="mt-3 text-sm sm:text-base text-beige/80 leading-relaxed max-w-xl">
                A dedicated team of engineers, designers, and strategists
                committed to crafting reliable digital products for modern
                businesses.
              </p>
            </div>
          </motion.div>

          {/* 02 - Our Mission (Editorial Off-White with Left Accent) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 p-8 sm:p-10 rounded-2xl bg-offwhite border border-forest/15 border-l-4 border-l-moss flex flex-col justify-between min-h-[260px]"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-moss">
              02 / Purpose
            </span>
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-forest">Our Mission</h3>
              <p className="mt-3 text-sm sm:text-base text-forest/80 leading-relaxed">
                To empower organizations with scalable technology, intuitive
                design, and strategic digital solutions that simplify operations
                and accelerate growth.
              </p>
            </div>
          </motion.div>

          {/* 03 - Our Vision (Warm Beige Minimal Block) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-5 p-8 sm:p-10 rounded-2xl bg-beige border border-forest/15 flex flex-col justify-between min-h-[250px]"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-moss">
              03 / Direction
            </span>
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-forest">Our Vision</h3>
              <p className="mt-3 text-sm sm:text-base text-forest/80 leading-relaxed">
                To be a trusted technology partner recognized for engineering
                excellence, transparent collaboration, and measurable business
                impact.
              </p>
            </div>
          </motion.div>

          {/* 04 - Why Choose Aamakya (Halftone Moss Feature Block) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-moss text-beige flex flex-col justify-between min-h-[250px] shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-beige/75">
                04 / Advantage
              </span>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-beige hover:text-sage transition-colors"
              >
                Work With Us
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-beige">
                Why Choose Aamakya
              </h3>
              <p className="mt-3 text-sm sm:text-base text-beige/85 leading-relaxed max-w-xl">
                We combine clean architecture with business-first
                thinking—delivering tailored solutions without unnecessary
                complexity.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
