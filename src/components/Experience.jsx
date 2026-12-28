import React from "react";
import { EXPERIENCES } from "../constants";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div className="pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1 }}
        className="my-20 text-center text-4xl"
      >
        Experience
      </motion.h2>

      <div className="mx-auto max-w-4xl space-y-6 px-4">
        {EXPERIENCES.map((experience, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 35 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            className="group relative overflow-hidden rounded-2xl border border-stone-800 bg-stone-950/50 p-6 shadow-lg shadow-black/20 transition duration-300 hover:border-stone-600 sm:p-8"
          >
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-stone-300 via-stone-500 to-transparent opacity-70" />

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                  {experience.role}
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-stone-100 sm:text-2xl">
                  {experience.company}
                </h3>
              </div>

              {experience.status && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-800/60 bg-emerald-950/40 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {experience.status}
                </span>
              )}
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-400 sm:text-base">
              {experience.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {experience.technologies.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="rounded-full border border-stone-800 bg-stone-900/80 px-3 py-1.5 text-xs font-medium text-stone-300 transition-colors group-hover:border-stone-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
