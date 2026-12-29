'use client';

import { motion } from 'framer-motion';
import { CODING_PROFILES, CODOLIO_AGGREGATE } from '@/data/codingProfiles';
import CodingProfileCard from './CodingProfileCard';

const aggregateHighlights = [
  {
    label: 'Questions Solved',
    value: CODOLIO_AGGREGATE.questionsSolved.toLocaleString(),
  },
  {
    label: 'Active Days',
    value: CODOLIO_AGGREGATE.activeDays.toLocaleString(),
  },
  {
    label: 'Contests Attended',
    value: CODOLIO_AGGREGATE.contestsAttended.toLocaleString(),
  },
  {
    label: 'Max Streak',
    value: `${CODOLIO_AGGREGATE.maxStreak} Days`,
  },
];

export default function CodingProfiles() {
  return (
    <section
      id="coding-profiles"
      className="py-24 bg-zinc-950 text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-mono text-accent mb-2">
            03. PROFILES &amp; STATS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Coding Profiles &amp; Achievements
          </h2>
          <p className="text-zinc-400 mt-4 max-w-2xl text-base md:text-lg leading-relaxed">
            Consistency, problem-solving, and continuous growth across multiple coding platforms.
          </p>
        </motion.div>

        {/* Authoritative aggregate summary bar sourced directly from Codolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-12 rounded-xl bg-zinc-900/70 border border-zinc-800 p-5 md:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-3 border-b border-zinc-800">
            <span className="text-xs font-mono uppercase tracking-wider text-accent">
              Aggregate Problem-Solving Snapshot
            </span>
            <span className="text-xs font-mono text-zinc-400">
              Source: Codolio (@Shubh_10) — de-duplicated cross-platform total
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {aggregateHighlights.map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="text-2xl md:text-3xl font-black text-white font-mono">
                  {item.value}
                </span>
                <span className="text-xs text-zinc-400 mt-1">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Responsive profile cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CODING_PROFILES.map((profile, idx) => (
            <CodingProfileCard key={profile.id} profile={profile} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
