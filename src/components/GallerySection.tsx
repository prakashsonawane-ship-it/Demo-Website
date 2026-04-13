import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const galleryItems = [
  {
    id: 1,
    title: 'Automotive Door Panel Mould',
    category: 'Injection',
    size: 'large',
    description: 'Complex multi-cavity injection mould for automotive interior door panels with integrated texture finish.',
    specs: '1200T press | 4-cavity | Class A surface',
    bg: 'from-blue-900/80 to-gray-900',
    icon: '🚗',
    accent: 'blue',
  },
  {
    id: 2,
    title: 'Aluminium Die Cast Housing',
    category: 'Die Cast',
    size: 'small',
    description: 'High-pressure die casting mould for precision aluminium electronics enclosure.',
    specs: '800T press | H13 steel | 500k shots',
    bg: 'from-orange-900/80 to-gray-900',
    icon: '🔩',
    accent: 'orange',
  },
  {
    id: 3,
    title: 'Medical Device Component',
    category: 'Medical',
    size: 'small',
    description: 'FDA-compliant precision mould for medical grade polymer components with 0.001mm tolerances.',
    specs: 'ISO 13485 | 8-cavity | Clean room',
    bg: 'from-teal-900/80 to-gray-900',
    icon: '🏥',
    accent: 'teal',
  },
  {
    id: 4,
    title: 'Aerospace Carbon Fibre Mould',
    category: 'Composite',
    size: 'small',
    description: 'Monolithic carbon fibre composite mould for aerodynamic wing section layup.',
    specs: 'Autoclave 180°C | ±0.05mm | Invar tool',
    bg: 'from-gray-800 to-gray-950',
    icon: '✈️',
    accent: 'gray',
  },
  {
    id: 5,
    title: 'Consumer Packaging Mould',
    category: 'Injection',
    size: 'small',
    description: 'High-speed thin-wall packaging mould for mass production of food-grade containers.',
    specs: '16-cavity | PET/PP | 2.5s cycle',
    bg: 'from-green-900/80 to-gray-900',
    icon: '📦',
    accent: 'green',
  },
  {
    id: 6,
    title: 'Electronics Connector Mould',
    category: 'Precision',
    size: 'large',
    description: 'Micro-precision multi-shot mould for miniature electrical connectors with insert moulding.',
    specs: '32-cavity | LCP/PBT | ±0.002mm',
    bg: 'from-purple-900/80 to-gray-900',
    icon: '🔌',
    accent: 'purple',
  },
];

const categories = ['All', 'Injection', 'Die Cast', 'Medical', 'Composite', 'Precision'];

const accentColors: Record<string, string> = {
  blue: 'border-blue-500/50 text-blue-400',
  orange: 'border-orange-500/50 text-orange-400',
  teal: 'border-teal-500/50 text-teal-400',
  gray: 'border-gray-500/50 text-gray-400',
  green: 'border-green-500/50 text-green-400',
  purple: 'border-purple-500/50 text-purple-400',
};

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-gray-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6">
            <span className="text-purple-400 text-sm font-medium tracking-wider uppercase">Our Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Project{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of our precision mould making expertise across industries and applications.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200 bg-gray-900/50'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`group relative bg-gradient-to-br ${item.bg} border border-gray-800/80 rounded-2xl overflow-hidden cursor-pointer ${
                  item.size === 'large' ? 'md:col-span-1 lg:row-span-1' : ''
                }`}
                style={{ minHeight: '260px' }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id={`dot-${item.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill="white"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#dot-${item.id})`}/>
                  </svg>
                </div>

                {/* Icon */}
                <div className="absolute top-6 right-6 text-5xl opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500">
                  {item.icon}
                </div>

                {/* Content */}
                <div className="relative p-6 h-full flex flex-col justify-end" style={{ minHeight: '260px' }}>
                  <div className="mt-auto">
                    <div className={`inline-flex px-3 py-1 rounded-full border text-xs font-medium mb-3 ${accentColors[item.accent]}`}>
                      {item.category}
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2 group-hover:text-blue-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{item.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-500 bg-gray-900/60 px-3 py-1.5 rounded-lg border border-gray-800">
                        {item.specs}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <AnimatePresence>
                  {hoveredId === item.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent pointer-events-none"
                    />
                  )}
                </AnimatePresence>

                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-colors duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
