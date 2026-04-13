import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const capabilities = [
  { label: 'CNC Machining', value: 98 },
  { label: 'EDM Processing', value: 95 },
  { label: 'Surface Finishing', value: 90 },
  { label: 'Quality Control', value: 99 },
];

const certifications = [
  { name: 'ISO 9001:2015', desc: 'Quality Management' },
  { name: 'ISO 13485', desc: 'Medical Devices' },
  { name: 'IATF 16949', desc: 'Automotive' },
  { name: 'AS9100D', desc: 'Aerospace' },
];

function SkillBar({ label, value, delay }: { label: string; value: number; delay: number }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-gray-300 font-medium">{label}</span>
        <span className="text-blue-400 font-bold">{value}%</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full relative"
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg shadow-blue-400/50 -mr-1" />
        </motion.div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: ref2, inView: inView2 } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-80 h-80 bg-blue-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-orange-900/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Image + overlay */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/images/mould-process.jpg"
                alt="Mould making process"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-white font-bold text-lg">State-of-the-Art Facility</div>
                <div className="text-gray-400 text-sm">50,000 sq ft | Sheffield, UK</div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={inView ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4, type: 'spring' }}
              className="absolute -top-6 -right-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-4 shadow-2xl shadow-orange-500/30"
            >
              <div className="text-3xl font-black">35+</div>
              <div className="text-xs font-medium opacity-90">Years<br/>Experience</div>
            </motion.div>

            {/* Team image */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden h-40">
                <img src="/images/team.jpg" alt="Our team" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent" />
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col justify-center">
                <div className="text-4xl font-black text-white">200+</div>
                <div className="text-blue-400 font-semibold text-sm">Expert Engineers</div>
                <div className="text-gray-500 text-xs mt-1">Design, machining & quality teams</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6">
              <span className="text-blue-400 text-sm font-medium tracking-wider uppercase">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Masters of the{' '}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                Moulding Art
              </span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Founded in 1987, MouldCraft Pro has grown from a small tool room into one of the UK's
              most respected mould making companies. We combine decades of hands-on expertise with
              the latest in CNC machining, CAD/CAM technology, and precision measurement.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Our 200-strong team of engineers and craftspeople are passionate about pushing the
              boundaries of what's possible in mould making. Whether it's a single prototype or
              a multi-million shot production tool, we deliver with uncompromising quality.
            </p>

            {/* Skill bars */}
            <div className="mb-8">
              {capabilities.map((cap, i) => (
                <SkillBar key={cap.label} label={cap.label} value={cap.value} delay={i * 0.15} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          ref={ref2}
          initial={{ opacity: 0, y: 40 }}
          animate={inView2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-center text-white font-bold text-2xl mb-8">
            Industry Certifications & Accreditations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView2 ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900/60 border border-gray-800 hover:border-blue-500/40 rounded-xl p-6 text-center backdrop-blur-sm transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="currentColor">
                    <path d="M12 2L3 7l9 5 9-5-9-5zM3 17l9 5 9-5M3 12l9 5 9-5"/>
                  </svg>
                </div>
                <div className="text-white font-bold text-sm mb-1">{cert.name}</div>
                <div className="text-gray-500 text-xs">{cert.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
