'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { CodingProfile, PlatformId } from '@/data/codingProfiles';

function PlatformLogo({ id }: { id: PlatformId }) {
  switch (id) {
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path
            fill="#FFA116"
            d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z"
          />
          <path
            fill="#FFFFFF"
            d="M10.615 11.49a1.266 1.266 0 0 0-1.266 1.266 1.266 1.266 0 0 0 1.266 1.265h9.119a1.266 1.266 0 0 0 1.266-1.265 1.266 1.266 0 0 0-1.266-1.266h-9.12z"
          />
        </svg>
      );
    case 'gfg':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path
            fill="#2F8D46"
            d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-2.135-2.078 3.571 3.571 0 0 1-.13-.353h7.418a4.26 4.26 0 0 1-.368 1.008zm-11.99-.654a3.793 3.793 0 0 1-2.134 2.078 4.51 4.51 0 0 1-3.117.016 3.7 3.7 0 0 1-1.104-.695 2.652 2.652 0 0 1-.564-.745 4.221 4.221 0 0 1-.368-1.006H9.59c-.038.12-.08.238-.13.352zm14.501-1.758a3.849 3.849 0 0 0-.082-.475l-9.634-.008a3.932 3.932 0 0 1 1.143-2.348c.363-.35.79-.625 1.26-.809a3.97 3.97 0 0 1 4.484.957l1.521-1.49a5.7 5.7 0 0 0-1.922-1.357 6.283 6.283 0 0 0-2.544-.49 6.35 6.35 0 0 0-2.405.457 6.007 6.007 0 0 0-1.963 1.276 6.142 6.142 0 0 0-1.325 1.94 5.862 5.862 0 0 0-.468 2.313v.046a5.862 5.862 0 0 0-.468-2.313 6.142 6.142 0 0 0-1.325-1.94 6.007 6.007 0 0 0-1.963-1.276 6.35 6.35 0 0 0-2.405-.457 6.283 6.283 0 0 0-2.544.49 5.7 5.7 0 0 0-1.922 1.357l1.521 1.49a3.97 3.97 0 0 1 4.484-.957c.47.184.897.46 1.26.809a3.932 3.932 0 0 1 1.143 2.348l-9.634.008a3.849 3.849 0 0 0-.082.475A5.647 5.647 0 0 0 0 12.66c0 .84.167 1.672.49 2.448a5.87 5.87 0 0 0 1.362 1.98 6.165 6.165 0 0 0 2.025 1.298 6.46 6.46 0 0 0 2.463.465 6.53 6.53 0 0 0 2.52-.482 5.98 5.98 0 0 0 2.03-1.332c.57-.585 1.018-1.28 1.318-2.044h-.416l-.042.1a5.49 5.49 0 0 0-.235-.65h1.164a5.49 5.49 0 0 0-.235.65l-.042-.1h-.416c.3.764.748 1.459 1.318 2.044a5.98 5.98 0 0 0 2.03 1.332 6.53 6.53 0 0 0 2.52.482 6.46 6.46 0 0 0 2.463-.465 6.165 6.165 0 0 0 2.025-1.298 5.87 5.87 0 0 0 1.362-1.98A6.34 6.34 0 0 0 24 12.66c0-.25-.013-.503-.039-.757z"
          />
        </svg>
      );
    case 'codeforces':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="1.5" y="9" width="5.2" height="12" rx="1.2" fill="#FFD100" />
          <rect x="9.4" y="3" width="5.2" height="18" rx="1.2" fill="#1F8ACB" />
          <rect x="17.3" y="11" width="5.2" height="10" rx="1.2" fill="#D92D20" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path
            fill="#0A66C2"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
          />
        </svg>
      );
    case 'codolio':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#FF6B00" fillOpacity="0.18" stroke="#FF6B00" strokeWidth="1.8" />
          <path
            d="M15.8 8.7A4.8 4.8 0 1 0 15.8 15.3"
            fill="none"
            stroke="#FF6B00"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="15.8" cy="12" r="1.4" fill="#FF6B00" />
        </svg>
      );
  }
}

interface CodingProfileCardProps {
  profile: CodingProfile;
  index: number;
}

export default function CodingProfileCard({ profile, index }: CodingProfileCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group flex flex-col rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-accent/50 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.1)]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 p-5 border-b border-zinc-800/80">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center">
            <PlatformLogo id={profile.id} />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white leading-tight truncate">
              {profile.name}
            </h3>
            {profile.username && (
              <p className="text-xs font-mono text-zinc-400 truncate mt-0.5">
                {profile.username}
              </p>
            )}
          </div>
        </div>
        {profile.badge && (
          <span className="flex-shrink-0 text-[11px] font-mono text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full">
            {profile.badge}
          </span>
        )}
      </div>

      {/* Screenshot (preserves aspect ratio without distortion) */}
      <div className="relative bg-zinc-950 border-b border-zinc-800/80 overflow-hidden">
        <div className="aspect-[16/10] w-full flex items-center justify-center p-2">
          <img
            src={profile.screenshot}
            alt={profile.screenshotAlt}
            loading="lazy"
            className="w-full h-full object-contain rounded-md transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </div>

      {/* Body & Stats */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        <p className="text-xs text-zinc-400 leading-relaxed">
          {profile.tagline}
        </p>

        <dl className="grid grid-cols-3 gap-2">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg bg-zinc-950/80 border border-zinc-800/80 px-2.5 py-2.5 text-center"
            >
              <dd className="text-sm sm:text-base font-bold text-white font-mono leading-tight">
                {stat.value}
              </dd>
              <dt className="text-[10px] text-zinc-400 mt-1 leading-tight">
                {stat.label}
              </dt>
              {stat.detail && (
                <p className="text-[9px] text-zinc-500 font-mono mt-0.5 truncate" title={stat.detail}>
                  {stat.detail}
                </p>
              )}
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-1">
          <a
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View Shubhang Singh's ${profile.name} profile (opens in a new tab)`}
            className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm font-mono text-zinc-200 hover:bg-accent hover:border-accent hover:text-black font-medium transition-all"
          >
            <span>View Profile</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
