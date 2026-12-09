import React from 'react';
import { ArrowLeft, Newspaper, MapPin, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import useDocumentTitle from '../hooks/useDocumentTitle';

const TITLE = 'Back at Exeter, this time as a Dragon';

export default function ExeterDragonsDen2026() {
  useDocumentTitle(TITLE + ' | Kaustubh Ramekar');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF8F3] to-white">
      {/* Hero Section */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#A4B494]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#3A6B35]/5 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#3A6B35] hover:text-[#2D5016] mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Blog</span>
          </Link>
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#3A6B35] to-[#2D5016] rounded-2xl mb-8 shadow-lg">
              <Newspaper className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#2C2C2C] mb-8 leading-tight">
              Back at Exeter, this time as a <span className="text-[#3A6B35]">Dragon</span> 🐉
            </h1>

            {/* Subtitle / meta block */}
            <div className="bg-white rounded-2xl shadow-md p-6 grid sm:grid-cols-2 gap-4 text-gray-700">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#3A6B35] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">Host</p>
                  <p className="font-semibold">University of Exeter Business School</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#3A6B35] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">Event</p>
                  <p className="font-semibold">Dragons' Den week, December 2026</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Newspaper className="w-5 h-5 text-[#3A6B35] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">Module</p>
                  <p className="font-semibold">AI, Business &amp; Society</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-[#3A6B35] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">My role</p>
                  <p className="font-semibold">Industry judge ("Dragon") for two days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 pb-24">
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 space-y-8 text-lg text-gray-700 leading-relaxed">

          <p className="text-justify">
            In December 2026, I was delighted to be invited back to my alma mater, the University of Exeter Business School, to judge as a "Dragon" at the Dragons' Den week. It was part of Prof. Alex Janes's module, AI, Business &amp; Society. Students pitched their AI business ideas to a panel of us from industry, and we scored each pitch and gave them honest, real-world feedback. I joined the panel for two days.
          </p>

          <p className="text-justify">
            I completed my master's in Business Analytics at Exeter in 2021. Walking back onto campus brought back a lot of memories: late nights on assignments, group projects, and the moment data and AI first clicked for me as a career path. Sitting on the other side of the table and judging the next generation's ideas felt like coming full circle.
          </p>

          <h2 className="text-2xl font-bold text-[#2D5016] pt-4">The Students Raised the Bar</h2>
          <p className="text-justify">
            They came with strong ideas for real problems, ranging from the healthcare industry and the retail industry to the struggles university students face in their early days on campus, and many more. AI ran right through their solutions, and several teams showed a fully functional, integrated MVP, which was very impressive at this stage. When the panel asked questions, they answered quickly and confidently. It was great to see.
          </p>

          <h2 className="text-2xl font-bold text-[#2D5016] pt-4">What Stayed With Me</h2>
          <p className="text-justify">
            Listening to the pitches, a few things stayed with me:
          </p>
          <ul className="space-y-4 pl-2">
            <li className="flex gap-3">
              <span className="mt-2.5 w-2 h-2 bg-[#3A6B35] rounded-full flex-shrink-0"></span>
              <span>The ideas that connected most began with a real problem people face and then showed how AI could help.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 w-2 h-2 bg-[#3A6B35] rounded-full flex-shrink-0"></span>
              <span>I enjoyed hearing teams talk about their data, where it comes from and how they'd look after it.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 w-2 h-2 bg-[#3A6B35] rounded-full flex-shrink-0"></span>
              <span>The teams that touched on ethics and building trust with users made their ideas feel even more ready for the real world.</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-[#2D5016] pt-4">Judging Alongside Prof. Alex Janes</h2>
          <p className="text-justify">
            One highlight was judging alongside Prof. Alex Janes, who brings more than 20 years of senior business experience to his teaching. He has written textbooks on strategy and marketing. Sitting next to him and hearing how he assessed each pitch was a real privilege. He brought together strategy, market fit and the realities of running a business. Judging turned out to be as much a learning experience for me as it was feedback for the students.
          </p>

          <h2 className="text-2xl font-bold text-[#2D5016] pt-4">Gratitude to Exeter</h2>
          <p className="text-justify">
            Graduating from the University of Exeter was a turning point in my life, and I remain truly thankful for all it has given me. The lessons I learned, the inspiring professors I was blessed to learn from and the opportunities it opened up have stayed with me ever since. I will always feel indebted to this institution, and my gratitude towards it is something I will carry for a lifetime. It felt special to return and contribute to the same community that once helped shape me. Exeter continues to be a place that inspires both its students and its alumni.
          </p>

          <p className="text-justify">
            A big thank you to Prof. Alex Janes and Ms Claire Harmer for inviting me, and to all the students who pitched. I really enjoyed it and would happily do it again.
          </p>

        </div>

        {/* Images: with Prof. Alex Janes first, then on campus */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <figure className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white">
            <img
              src="/images/exeter_dragons_den_with_prof.jpg"
              alt="With Prof. Alex Janes at the University of Exeter Business School"
              className="w-full h-auto object-contain"
            />
            <figcaption className="px-4 py-3 text-sm text-gray-600 text-center">With Prof. Alex Janes</figcaption>
          </figure>
          <figure className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white">
            <img
              src="/images/exeter_dragons_den_campus.jpg"
              alt="Back on the University of Exeter campus"
              className="w-full h-auto object-contain"
            />
            <figcaption className="px-4 py-3 text-sm text-gray-600 text-center">Back on campus at the University of Exeter</figcaption>
          </figure>
        </div>

        <Link
          to={createPageUrl('Blog')}
          className="inline-flex items-center gap-2 text-[#3A6B35] hover:text-[#2D5016] mt-10 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to all posts
        </Link>
      </div>
    </div>
  );
}
