import { motion } from 'framer-motion';

interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: 'https://images.pexels.com/photos/2792186/pexels-photo-2792186.jpeg',
    alt: 'Gourmet Signature Dish',
    category: 'Signature Dishes',
  },
  {
    src: 'https://images.pexels.com/photos/25205263/pexels-photo-25205263.jpeg',
    alt: 'Prime Wagyu Main Course',
    category: 'Main Courses',
  },
  {
    src: 'https://images.pexels.com/photos/35583855/pexels-photo-35583855.jpeg',
    alt: 'Luxury Dessert Presentation',
    category: 'Desserts',
  },
  {
    src: 'https://images.pexels.com/photos/19089527/pexels-photo-19089527.png',
    alt: 'Restaurant Interior Design',
    category: 'Ambience',
  },
  {
    src: 'https://images.pexels.com/photos/33474124/pexels-photo-33474124.jpeg',
    alt: 'Exquisite Fine Dining Plate',
    category: 'Signature Dishes',
  },
  {
    src: 'https://images.pexels.com/photos/1872892/pexels-photo-1872892.jpeg',
    alt: 'Elegant Dining Tables',
    category: 'Ambience',
  },
  {
    src: 'https://images.pexels.com/photos/34581819/pexels-photo-34581819.jpeg',
    alt: 'Wine Service Setting',
    category: 'Wine & Spirits',
  },
];

export default function GallerySection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="gallery"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal border-t border-gold/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-1 bg-gold" />
            <p className="text-gold text-sm font-montserrat tracking-widest uppercase">
              Visual Journey
            </p>
            <div className="w-12 h-1 bg-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4">
            Gallery
          </h2>
          <p className="text-ivory/60 font-light">
            A glimpse into our world of culinary artistry and refined elegance
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative h-72 overflow-hidden group cursor-pointer"
            >
              {/* Image Container */}
              <motion.img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />

              {/* Dark Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                {/* Category Tag */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <p className="text-gold text-sm font-montserrat tracking-widest uppercase">
                    {item.category}
                  </p>
                </motion.div>

                {/* Alt Text */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="opacity-0 group-hover:opacity-100 text-ivory text-center font-serif text-xl font-semibold mt-4 max-w-xs transition-opacity"
                >
                  {item.alt}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
