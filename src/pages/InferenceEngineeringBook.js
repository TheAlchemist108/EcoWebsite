import React from 'react';
import { ArrowLeft, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import useDocumentTitle from '../hooks/useDocumentTitle';

const TITLE = 'Why you should read Inference Engineering';
const DOWNLOAD_URL = 'https://www.baseten.co/inference-engineering/digital-download/';
const ONLINE_URL = 'https://www.baseten.co/inference-engineering/book/';

const LAYERS = [
  ['Runtime:', 'making one model run as fast as possible on one machine.'],
  ['Infrastructure:', 'scaling that model across clusters, regions, and clouds without losing uptime.'],
  ['Tooling:', 'giving engineers enough control to be confident, and enough abstraction to be productive.'],
];

const CHAPTERS = [
  ['0. Inference', 'The three-layer map of the field'],
  ['1. Prerequisites', 'Use cases, latency and cost budgets, model selection, evals'],
  ['2. Models', 'How LLMs and image models actually generate output, and where they bottleneck'],
  ['3. Hardware', 'GPU compute and memory, NVIDIA generations from Hopper to Rubin, local and mobile inference'],
  ['4. Software', 'CUDA, PyTorch, and engines like vLLM, SGLang, TensorRT-LLM, and NVIDIA Dynamo'],
  ['5. Techniques', 'Quantisation, speculative decoding, caching, parallelism, disaggregation'],
  ['6. Modalities', 'Vision, embeddings, speech-to-text, text-to-speech, image, and video models'],
  ['7. Production', 'Containers, autoscaling, multi-cloud capacity, deployment, cost, observability'],
];

const READERS = [
  ['Software and ML engineers moving into AI', 'A full map of the stack, from GPUs to autoscaling', 'Read it cover to cover'],
  ['AI and agent builders', 'How to measure and cut latency when one user action triggers many model calls', '1, 5, 7'],
  ['Platform and DevOps engineers', 'Containers, cold starts, multi-cloud capacity, zero-downtime deploys', '0, 7'],
  ['Founders and product managers', 'When to stay on APIs, when to switch to your own models, and what it costs', 'Preface, 0, 1'],
  ['CTOs and enterprise architects', 'Build-versus-buy thinking, uptime, data sovereignty, compliance', '0, 1, 7'],
  ['Students and researchers', 'A practical view of where research ideas like speculative decoding meet production', '2, 5, Appendix B'],
];

const INSIGHTS = [
  ['Start on APIs, switch later.', 'Before product-market fit, pay-per-token APIs are usually the right call. Move to dedicated deployments only when scale, a custom model, or multi-model pipelines give you a clear business reason. Owning inference raises your engineering load and your minimum monthly spend.'],
  ['Model choice beats every optimisation.', 'On the same hardware, a smaller model is faster and cheaper. The biggest performance decision is which model you pick, so always check whether a smaller one can do the job.'],
  ['Evals come before speed.', 'There is no point making a model fast if it is not good enough. Your own task-specific evals also give you a baseline, so you can tell whether an optimisation quietly hurt quality. Public benchmarks are useful for shortlisting but are easily gamed.'],
  ['Small, fine-tuned models can match giants on narrow tasks.', "The book's example is text-to-SQL: a fine-tuned model of a few billion parameters can match general coding models hundreds of times larger on that one job."],
  ['Measure the slow requests, not the average.', 'Response times are skewed, and a few slow requests ruin trust. Track P90 and P99 latency, not just the mean. If the model is fast but users still wait, the problem is in your infrastructure, not the model.'],
  ["Know your app's shape.", 'A voice agent needs low end-to-end latency, a chatbot needs a fast first token, and a batch transcription job needs throughput. For agents, one user action can trigger many model calls, so latency adds up quickly. The same model may need two separate deployments for online and offline use.'],
  ['A handful of techniques do most of the work.', 'Batching, KV caching, quantisation, speculative decoding, parallelism, and splitting prefill from decode appear again and again. Learn these six and most vendor claims start to make sense.'],
];

const CAVEATS = [
  ['It comes from a vendor.', "Baseten sells inference, and the last section of the book describes its platform. The rest is largely vendor-neutral, but read the cost and uptime claims as a practitioner's view, not independent research."],
  ['It is broad, not deep.', 'It explains what speculative decoding or disaggregation are and when to use them. It will not teach you to implement them; the reading list in Appendix B is where you go next.'],
  ['It is NVIDIA-heavy and dated to January 2026.', 'Hardware and engine names will age quickly. The principles behind them will last much longer.'],
];

function Heading({ children }) {
  return <h2 className="text-2xl font-bold text-[#2D5016] pt-4">{children}</h2>;
}

function Bullets({ items }) {
  return (
    <ul className="space-y-4 pl-2">
      {items.map(([lead, text]) => (
        <li key={lead} className="flex gap-3">
          <span className="mt-2.5 w-2 h-2 bg-[#3A6B35] rounded-full flex-shrink-0"></span>
          <span>
            <strong>{lead}</strong> {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm sm:text-base text-left border-collapse">
        <thead>
          <tr className="border-b-2 border-[#3A6B35]">
            {head.map((h) => (
              <th key={h} className="py-3 pr-3 align-bottom font-semibold text-[#2D5016]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-gray-200">
              {row.map((cell, i) => (
                <td key={i} className={'py-3 pr-3 align-top ' + (i === 0 ? 'font-medium text-[#2C2C2C]' : '')}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#3A6B35] font-semibold hover:underline">
      {children}
    </a>
  );
}

export default function InferenceEngineeringBook() {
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
            <h1 className="text-4xl lg:text-5xl font-bold text-[#2C2C2C] leading-tight">
              Why you should read <span className="text-[#3A6B35] italic">Inference Engineering</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 pb-24">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-12 space-y-8 text-lg text-gray-700 leading-relaxed">
          <p>
            Most AI conversations are about training: who has the biggest model and the best benchmark score. But every time you send a prompt, a different job begins. Someone has to run that model on a GPU, fast enough that you don't notice and cheap enough that the business survives. That job is inference, and it is where most of the money in AI now goes.
          </p>
          <p>
            Philip Kiely's <em>Inference Engineering</em> is the clearest map of that job I have found. If you build, buy, or plan around AI products, it is worth a weekend of your time. Here is why, who will get the most from it, and the ideas I think are worth stealing.
          </p>
          <p>
            <em>Inference Engineering</em> is a roughly 260-page guide to serving generative AI models in production. Kiely spent four years at Baseten, an inference platform, and built the book from his talks, docs, and interviews with the company's engineers. It was finished in January 2026 and published by Baseten Books. The digital edition is a free download from <ExternalLink href={DOWNLOAD_URL}>baseten.co</ExternalLink>.
          </p>
          <p>The book frames inference as three layers that must work together:</p>
          <Bullets items={LAYERS} />
          <p>It then walks the stack in eight chapters, from "what is inference" to running it in production:</p>
          <Table head={['Chapter', 'What you learn']} rows={CHAPTERS} />
          <p>Two appendices add a glossary and a curated reading list.</p>

          <Heading>Why you should read it</Heading>
          <p>
            <strong>Open models changed the game.</strong> Kiely argues that the gap between closed and open models largely closed when DeepSeek V3 and R1 arrived in December 2024 and January 2025. Hugging Face now hosts over two million open models. Once you can run your own model, <em>how</em> you run it becomes a competitive advantage, not someone else's problem.
          </p>
          <p>
            <strong>Inference is where the levers are.</strong> The book names three things you gain by owning your inference: lower latency for real-time apps, higher uptime than shared APIs, and costs that can be dramatically lower at scale. Those are exactly the numbers that decide whether an AI product is viable.
          </p>
          <p>
            <strong>The field is young, so you can catch up fast.</strong> In late 2022 there were perhaps a few hundred people doing this work worldwide. Kiely's message to newcomers is that you are early. A single book that maps the whole stack is the fastest way in.
          </p>
          <p>
            <strong>It is a map, not a maze.</strong> Most material on this topic is either a vendor blog post or a research paper. This book sits in between. It explains each concept in plain language, with diagrams, and tells you when it matters for your product.
          </p>

          <Heading>Who will benefit most</Heading>
          <p>The book is written for engineers, but much of it pays off for anyone who makes decisions about AI products.</p>
          <Table head={['Reader', 'What they get', 'Chapters to start with']} rows={READERS} />
          <p>You do not need to know CUDA to start. The first two chapters assume only general software knowledge, and the glossary covers the jargon.</p>

          <Heading>Seven insights worth taking away</Heading>
          <ol className="list-decimal space-y-4 pl-6 marker:text-[#3A6B35] marker:font-bold">
            {INSIGHTS.map(([lead, text]) => (
              <li key={lead} className="pl-2">
                <strong>{lead}</strong> {text}
              </li>
            ))}
          </ol>

          <Heading>What to keep in mind</Heading>
          <Bullets items={CAVEATS} />
          <p>
            If you are short on time, read the Preface, Chapter 0, and Chapter 1. That's about 40 pages, and they explain why inference matters and how to think about it before you touch a GPU. Then skim the Chapter 5 headings so the vocabulary is familiar, and keep the glossary open whenever a vendor pitch gets technical.
          </p>
          <p>
            Training gets the headlines, but inference decides whether an AI product is fast, reliable, and affordable. This book is a free, well-drawn map of that territory. Download it, read the first three chapters this week, and tell me in the comments which insight changed how you think about the AI tools you use.
          </p>
          <p>
            <strong>Get the book:</strong> <ExternalLink href={DOWNLOAD_URL}>Inference Engineering by Philip Kiely</ExternalLink> (free digital edition), or <ExternalLink href={ONLINE_URL}>read it online</ExternalLink>.
          </p>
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
