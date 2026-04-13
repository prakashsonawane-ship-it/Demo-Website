import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  {
    number: '01',
    title: 'Design Consultation',
    description: 'We begin with a thorough consultation to understand your product requirements, material specifications, and production volume goals. Our engineers assess DFM considerations.',
    icon: '🎯',
    color: 'from-blue-600 to-blue-400',
    border: 'border-blue-500/40',
  },
  {
    number: '02',
    title: '3D CAD Design',
    description: 'Our expert designers create detailed 3D mould models using cutting-edge CAD software, incorporating parting lines, gating systems, cooling channels, and ejection mechanisms.',
    icon: '📐',
    color: 'from-purple-600 to-purple-400',
    border: 'border-purple-500/40',
  },
  {
    number: '03',
    title: 'Mould Flow Analysis',
    description: 'Advanced simulation software validates fill patterns, cooling efficiency, and potential defect areas before any metal is cut—saving time and cost in production.',
    icon: '🔬',
    color: 'from-teal-600 to-teal-400',
    border: 'border-teal-500/40',
  },
  {
    number: '04',
    title: 'CNC Machining',
    description: 'State-of-the-art 5-axis CNC machining centres create mould components to micron-level tolerances. Our machinery operates 24/7 for fastest delivery.',
    icon: '⚙️',
    color: 'from-orange-600 to-orange-400',
    border: 'border-orange-500/40',
  },
  {
    number: '05',
    title: 'EDM & Surface Finishing',
    description: 'Electrical discharge machining handles intricate cavities and fine details. Expert polishing, texturing, and surface treatments ensure the highest part quality.',
    icon: '✨',
    color: 'from-yellow-600 to-yellow-400',
    border: 'border-yellow-500/40',
  },
  {
    number: '06',
    title: 'Trial & Validation',
    description: 'Rigorous trialling and first article inspection using CMM measurement ensures dimensional accuracy. We iterate until perfect parts are consistently produced.',
    icon: '✅',
    color: 'from-green-600 to-green-400',
    border: 'border-green-500/40',
  },
];

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 }}
      className={`flex items-start gap-6 ${isEven ? 'flex-row' : 'flex-row-reverse'} md:flex-row`}
    >
      {/* Step number + connector */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-xl`}
        >
          {step.icon}
        </motion.div>
        {index < steps.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="w-0.5 h-16 bg-gradient-to-b from-gray-700 to-transparent origin-top mt-2"
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        whileHover={{ x: isEven ? 6 : -6, transition: { duration: 0.2 } }}
        className={`flex-1 bg-gray-900/60 border ${step.border} rounded-2xl p-6 mb-8 backdrop-blur-sm hover:bg-gray-900/80 transition-colors duration-300`}
      >
        <div className="flex items-center gap-3 mb-3">
          <span className={`text-sm font-mono font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
            {step.number}
          </span>
          <div className={`h-px flex-1 bg-gradient-to-r ${step.color} opacity-30`} />
        </div>
        <h3 className="text-white font-bold text-xl mb-2">{step.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
      </motion.div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: titleRef, inView: titleInView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section id="process" ref={sectionRef} className="relative py-24 bg-gray-950 overflow-hidden">
      {/* Parallax background element */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-orange-900/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 mb-6">
            <span className="text-orange-400 text-sm font-medium tracking-wider uppercase">How We Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
              6-Step Process
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            A proven, systematic approach that guarantees precision, repeatability,
            and on-time delivery for every mould we build.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
