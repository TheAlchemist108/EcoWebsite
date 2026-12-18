import React from 'react';
import { ArrowLeft, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import useDocumentTitle from '../hooks/useDocumentTitle';

const SERIF = 'Georgia, "Times New Roman", serif';

export default function Gratitude() {
  useDocumentTitle('Gratitude | Kaustubh Ramekar');

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F4F1E8] to-[#FAF8F3]">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#A4B494]/20 blur-3xl"></div>
      <div className="pointer-events-none absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-[#3A6B35]/10 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-24 pb-24 lg:px-8">
        <Link
          to={createPageUrl('Home')}
          className="mb-12 inline-flex items-center gap-2 text-[#3A6B35] transition-colors hover:text-[#2D5016]"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Heading */}
        <header className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#3A6B35]">With thanks</p>
          <h1 className="text-5xl text-[#2C2C2C] lg:text-7xl" style={{ fontFamily: SERIF }}>
            Gratitude
          </h1>
          <div className="mx-auto mt-8 flex items-center justify-center gap-4 text-[#3A6B35]">
            <span className="h-px w-16 bg-[#3A6B35]/40"></span>
            <Leaf className="h-5 w-5" />
            <span className="h-px w-16 bg-[#3A6B35]/40"></span>
          </div>
        </header>

        {/* Letter */}
        <article
          className="rounded-3xl border border-[#A4B494]/40 bg-white/90 p-8 shadow-xl sm:p-12 lg:p-16"
          style={{ fontFamily: SERIF }}
        >
          <p className="mb-8 text-center text-2xl italic leading-relaxed text-[#2D5016] sm:text-3xl">
            No one arrives anywhere alone, and I am no exception.
          </p>

          <div className="space-y-7 text-lg leading-9 text-gray-700 sm:text-xl sm:leading-10">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-6xl first-letter:font-bold first-letter:leading-none first-letter:text-[#3A6B35]">
              I am deeply grateful to my parents and my family, whose sacrifices, patience and quiet faith have given me every opportunity I have had. To my teachers and professors, in India and in the United Kingdom, thank you for your guidance, your time and the standards you set for me; much of what I know began in your classrooms. To my mentors, thank you for your honest advice and for trusting me with real responsibility.
            </p>
            <p>
              I am thankful, too, for my partners and collaborators, and for the communities in London that welcomed me, challenged me and made a new city feel like home. To my friends, thank you for the laughter, the late nights and the steady encouragement on difficult days.
            </p>
            <p>
              Whatever I have achieved belongs, in large part, to all of you. I carry your kindness with me, and I hope to pass it on.
            </p>
          </div>

          <div className="mt-12 flex items-center justify-end gap-4">
            <span className="h-px w-16 bg-[#3A6B35]/40"></span>
            <p className="text-2xl italic text-[#2D5016]">Kaustubh Ramekar</p>
          </div>
        </article>

        <Link
          to={createPageUrl('Home')}
          className="mt-12 inline-flex items-center gap-2 font-medium text-[#3A6B35] transition-colors hover:text-[#2D5016]"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
