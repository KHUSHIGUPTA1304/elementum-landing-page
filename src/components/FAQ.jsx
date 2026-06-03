import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What is Elementum?',
      answer: 'Elementum is a next-generation creative agency specializing in business transformation, brand storytelling, culture structuring, and digital platform engineering. We bridge the gap between creative thinkers and strategic doers.',
    },
    {
      question: 'How do you measure success in your partnerships?',
      answer: 'We focus on clear, measurable indicators: website traffic growth, conversion rate optimization, pipeline velocity, digital literacy scores, and overall brand engagement metrics. Our work with clients has historically driven an average of 90% traffic growth within the first quarter.',
    },
    {
      question: 'What does the Office of Transformation do?',
      answer: 'Our Office of Transformation leads organizational evolution, helping traditional teams adopt modern digital practices. This includes process re-engineering, tool alignment, and training culture-focused digital departments.',
    },
    {
      question: 'How can we start working with Elementum?',
      answer: 'Getting started is straightforward. Click the "Get Started" button in the navigation bar to contact our team directly, or join our newsletter list below to receive our latest resources and schedule a discovery call.',
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-10 w-24 h-48 bg-purple-500/10 rounded-r-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 sm:px-12 relative z-10 text-center">
        {/* Title */}
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-tight mb-16 sm:mb-24 animate-fade-in-up">
          <span className="highlight-pill bg-[#e2f1e8] text-[#1b4332] border border-[#c3e2cf] px-4 py-0.5 rounded-full inline-block font-heading">
            Frequently
          </span>{' '}
          Asked <span className="highlight-underline">Questions</span>
        </h2>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto text-left">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-zinc-100 rounded-2xl bg-zinc-50 hover:bg-zinc-50/80 transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full py-6 px-6 sm:px-8 flex items-center justify-between gap-4 font-sans text-base sm:text-lg font-bold text-zinc-900 focus:outline-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className="flex-shrink-0 w-8 h-8 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-600 transition-colors duration-300">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 opacity-100 border-t border-zinc-100/50' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="p-6 sm:p-8 font-sans text-sm sm:text-base text-zinc-500 leading-relaxed bg-white">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
