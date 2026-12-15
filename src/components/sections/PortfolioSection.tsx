"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { projects } from "@/data/projects";

export default function PortfolioSection() {
  return (
    <section id="work" className="py-14 lg:py-20 bg-beige/40 border-y border-forest/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-offwhite border border-forest/15 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D9AD45]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-forest">
                Our Work
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-[1.12]">
              Completed Projects
            </h2>
            <p className="mt-4 text-base text-forest/75 leading-relaxed">
              Real-world digital platforms we have designed and delivered for
              businesses and professionals.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss transition-colors shrink-0"
          >
            Discuss Your Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl bg-offwhite border border-forest/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-sage transition-all duration-300"
            >
              <div>
                {/* Abstract Mockup Header */}
                <div className="relative h-48 bg-forest p-6 flex flex-col justify-between overflow-hidden">
                  <div className="absolute inset-0 bg-tech-grid-light opacity-40 pointer-events-none" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-moss/80 text-beige text-[11px] font-semibold tracking-wider uppercase border border-beige/15">
                      {project.accentLabel}
                    </span>
                    <Layers className="w-5 h-5 text-sage" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-xs font-medium text-sage uppercase tracking-wider">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold text-beige mt-1">
                      {project.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7">
                  <p className="text-sm text-forest/80 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-beige text-forest text-xs font-medium border border-forest/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 pb-7 pt-2">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-forest text-beige text-sm font-semibold hover:bg-moss transition-colors"
                >
                  View Project
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
