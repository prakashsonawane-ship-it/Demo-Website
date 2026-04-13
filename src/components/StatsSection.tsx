import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function CountUp({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { value: 35, suffix: '+', label: 'Years of Expertise', desc: 'Established 1987', icon: '🏆' },
  { value: 5000, suffix: '+', label: 'Moulds Delivered', desc: 'Across 40+ industries', icon: '🔧' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', desc: 'Based on 2024 survey', icon: '⭐' },
  { value: 24, suffix: '/7', label: 'Production Hours', desc: 'Day and night operation', icon: '⏱️' },
  { value: 120, suffix: '+', label: 'Countries Served', desc: 'Global reach', icon: '🌍' },
  { value: 0.001, suffix: 'mm', label: 'Min Tolerance', desc: 'Micron precision', icon: '🔬' },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="relative py-20 overflow-hidden bg-gray-950">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-blue-950/10 to-gray-950 pointer-events-none" />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full opacity-5"
            style={{
              background: i % 2 === 0 ? '#3b82f6' : '#f97316',
              left: `${(i % 3) * 33}%`,
              top: `${Math.floor(i / 3) * 50}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.03, 0.07, 0.03],
            }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-3">
            Numbers That{' '}
            <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
              Define Us
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Our track record speaks for itself</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-gray-900/70 border border-gray-800 hover:border-blue-500/40 rounded-2xl p-5 text-center backdrop-blur-sm transition-all duration-300"
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-black text-white mb-1">
                {stat.value < 1 ? (
                  <span>{stat.value}{stat.suffix}</span>
                ) : (
                  <CountUp end={stat.value} suffix={stat.suffix} />
                )}
              </div>
              <div className="text-blue-400 font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-gray-600 text-xs">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
