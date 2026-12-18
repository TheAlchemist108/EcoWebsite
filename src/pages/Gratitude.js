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
    text: [
      'My mother and father worked in a school in Kondhali, and when we moved to Nagpur for our studies they chose to travel 50 kilometres every day for work so that my sister and I could have a better education. Everything I have done since began with that sacrifice. Thank you for your patience, your trust and your quiet support at every step.',
    ],
  },
  {
    title: 'My family',
    names: [],
    text: [
      'To my elder sister, my grandmother, my aunt and my younger brother: thank you for standing behind me, for coming to cheer me on, and for believing in me long before I had anything to show. Whatever I have become, I became it with all of you beside me.',
    ],
  },
  {
    title: 'My teachers in India',
    names: [],
    text: [
      'My school teachers gave me my first lessons, and also my curiosity and my confidence. They noticed ideas I was shy about, encouraged me to take them to the exhibition stage, and taught me that it is fine not to know an answer as long as I keep asking. I am grateful for every hour of their care.',
    ],
  },
  {
    title: 'My professors in India',
    names: [],
    text: [
      'My professors taught me to think carefully, to question what I read and to work with discipline. Their guidance gave me the foundation that everything else was built on, and I carry it with me in my work today.',
    ],
  },
  {
    title: 'My professors in the UK',
    names: ['Prof. Alex Janes', 'Ms Claire Harmer'],
    text: [
      'At the University of Exeter I learned from professors who opened up data and AI for me as a career and taught me to ask honest, careful questions. I am thankful for the lessons, for their time and for the opportunities that followed. Most recently, Prof. Alex Janes and Ms Claire Harmer welcomed me back to judge the students’ pitches, which meant a great deal to me.',
    ],
  },
  {
    title: 'My mentors',
    names: ['Mr. Vivek Phadke'],
    text: [
      'Mentors have given me their time, their experience and their honest advice, often when I needed it most. Some taught me how to turn an idea into something that works in the real world, and others simply told me to keep going. Thank you for guiding me and for trusting me with real work.',
    ],
  },
  {
    title: 'My friends',
    names: [],
    text: [
      'To my friends, who stayed up late with me, shared the hard days and celebrated the small wins: thank you. This journey would have been far lonelier and far less fun without you.',
    ],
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
        {GROUPS.map((group) => (
          <section key={group.title} className="bg-white rounded-2xl shadow-lg p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-[#2D5016] mb-4">{group.title}</h2>
            {group.text.map((paragraph) => (
              <p key={paragraph} className="text-lg text-gray-700 leading-relaxed text-justify">
                {paragraph}
              </p>
            ))}
            <NameChips names={group.names} />
          </section>
        ))}

        <section className="bg-gradient-to-br from-[#3A6B35] to-[#2D5016] rounded-2xl shadow-lg p-8 lg:p-10 text-white">
          <p className="text-lg leading-relaxed text-justify">
            To everyone named here, and to the many who are not: thank you. I am grateful for your guidance, your kindness and the faith you placed in me. I hope my work makes you proud, and that I can pass on to others what you gave to me.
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
