import React from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import useDocumentTitle from '../hooks/useDocumentTitle';

// Add a person's name to the relevant group's `names` list and it appears on the page.
const GROUPS = [
  {
    title: 'My parents',
    names: [],
    text: ['Thank you for every sacrifice, for your patience and for always believing in me.'],
  },
  {
    title: 'My family',
    names: [],
    text: ['To my sister, grandmother, aunt and brother: thank you for standing beside me all the way.'],
  },
  {
    title: 'My teachers in India',
    names: [],
    text: ['Thank you for my first lessons, my curiosity and my confidence.'],
  },
  {
    title: 'My professors in India',
    names: [],
    text: ['Thank you for your guidance and for the strong foundation you gave me.'],
  },
  {
    title: 'My professors in the UK',
    names: ['Prof. Alex Janes', 'Ms Claire Harmer'],
    text: ['Thank you for your teaching, your time and the opportunities that followed.'],
  },
  {
    title: 'My mentors',
    names: ['Mr. Vivek Phadke'],
    text: ['Thank you for your advice, your experience and for trusting me.'],
  },
  {
    title: 'My communities in London',
    names: [],
    text: ['Thank you for welcoming me, for the conversations and for helping London feel like home.'],
  },
  {
    title: 'My friends',
    names: [],
    text: ['Thank you for the late nights, the laughter and for being there through it all.'],
  },
];

function NameChips({ names }) {
  if (!names.length) return null;
  return (
    <div className="flex flex-wrap gap-2 mt-5">
      {names.map((name) => (
        <span key={name} className="px-4 py-1.5 bg-[#3A6B35]/10 text-[#2D5016] rounded-full text-sm font-semibold">
          {name}
        </span>
      ))}
    </div>
  );
}

export default function Gratitude() {
  useDocumentTitle('Gratitude | Kaustubh Ramekar');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF8F3] to-white">
      {/* Hero Section */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#A4B494]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#3A6B35]/5 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <Link
            to={createPageUrl('Home')}
            className="inline-flex items-center gap-2 text-[#3A6B35] hover:text-[#2D5016] mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#3A6B35] to-[#2D5016] rounded-2xl mb-8 shadow-lg">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#2C2C2C] mb-6 leading-tight">
              My <span className="text-[#3A6B35]">Gratitude</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              No one reaches this far alone. This page is my thank you to the people who guided, taught and supported me along the way.
            </p>
          </div>
        </div>
      </div>

      {/* Groups */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 pb-24 space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
        {GROUPS.map((group) => (
          <section key={group.title} className="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
            <h2 className="text-xl font-bold text-[#2D5016] mb-3">{group.title}</h2>
            {group.text.map((paragraph) => (
              <p key={paragraph} className="text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
            <NameChips names={group.names} />
          </section>
        ))}
        </div>

        <section className="bg-gradient-to-br from-[#3A6B35] to-[#2D5016] rounded-2xl shadow-lg p-8 lg:p-10 text-white">
          <p className="text-lg leading-relaxed text-justify">
            To everyone named here, and to the many who are not: thank you. I am grateful to you all.
          </p>
        </section>

        <Link
          to={createPageUrl('Home')}
          className="inline-flex items-center gap-2 text-[#3A6B35] hover:text-[#2D5016] mt-4 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
