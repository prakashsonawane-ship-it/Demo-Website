import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const testimonials = [
  {
    id: 1,
    name: 'James Thornton',
    role: 'Head of Manufacturing',
    company: 'AutoDrive Systems',
    quote: "MouldCraft Pro delivered our 48-cavity hot runner mould ahead of schedule and under budget. The surface quality was exceptional and first-off parts were within spec. They're our go-to toolmaker.",
    rating: 5,
    industry: 'Automotive',
  },
  {
    id: 2,
    name: 'Dr. Sarah Mitchell',
    role: 'VP Engineering',
    company: 'MedTech Innovations',
    quote: "Working with MouldCraft on our Class III medical device mould was seamless. Their ISO 13485 accreditation and attention to documentation made our regulatory submissions straightforward.",
    rating: 5,
    industry: 'Medical',
  },
  {
    id: 3,
    name: 'Robert Chen',
    role: 'Director of Operations',
    company: 'Pacific Electronics',
    quote: "We've had 12 multi-cavity precision moulds built by MouldCraft over 5 years. Consistent quality, tight tolerances, and their maintenance programme keeps our tools running perfectly.",
    rating: 5,
    industry: 'Electronics',
  },
  {
    id: 4,
    name: 'Emma Dubois',
    role: 'Product Development Lead',
    company: 'AeroTech UK',
    quote: "The composite mould they built for our aircraft panel was a masterpiece of engineering. Perfect surface finish, dimensionally exact, and the team's technical knowledge is second to none.",
    rating: 5,
    industry: 'Aerospace',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gray-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/10 via-transparent to-purple-950/10" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="text-yellow-400 text-sm font-medium tracking-wider uppercase">Client Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            What Our{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
        </motion.div>

        {/* Main testimonial carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-900/80 border border-gray-800 rounded-3xl p-8 md:p-12 backdrop-blur-sm mb-8"
            >
              {/* Quote mark */}
              <div className="text-8xl text-blue-500/20 font-serif leading-none mb-4 -mt-4">"</div>

              <p className="text-gray-200 text-xl md:text-2xl leading-relaxed mb-8 -mt-6 italic">
                {testimonials[current].quote}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                    {testimonials[current].name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">{testimonials[current].name}</div>
                    <div className="text-gray-400 text-sm">{testimonials[current].role}</div>
                    <div className="text-blue-400 text-sm font-medium">{testimonials[current].company}</div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-1">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">★</span>
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium">
                    {testimonials[current].industry}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-2.5 bg-blue-500'
                    : 'w-2.5 h-2.5 bg-gray-700 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mini cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.id}
              onClick={() => setCurrent(i)}
              whileHover={{ scale: 1.03 }}
              className={`text-left p-4 rounded-xl border transition-all duration-300 ${
                i === current
                  ? 'bg-blue-900/30 border-blue-500/50'
                  : 'bg-gray-900/50 border-gray-800 hover:border-gray-700'
              }`}
            >
              <div className="text-white font-semibold text-sm mb-1">{t.name}</div>
              <div className="text-gray-500 text-xs">{t.company}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
