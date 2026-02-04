import { motion } from 'framer-motion';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-charcoal"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/2792186/pexels-photo-2792186.jpeg)',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative h-full flex flex-col items-center justify-center px-4 text-center"
      >
        {/* Tagline */}
        <motion.div variants={itemVariants}>
          <p className="text-gold text-sm md:text-base font-montserrat tracking-[0.3em] uppercase">
            Welcome to Luxury
          </p>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-serif font-bold text-ivory mt-6 mb-6 tracking-wider drop-shadow-lg"
        >
          ELIXER
        </motion.h1>

        {/* Divider */}
        <motion.div variants={itemVariants} className="w-16 h-1 bg-gold mb-8" />

        {/* Tagline Text */}
        <motion.p
          variants={itemVariants}
          className="text-ivory text-xl md:text-2xl font-light mb-12 max-w-2xl"
        >
          An Experience Beyond Dining
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 mb-20"
        >
          <motion.a
            href="#reserve"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="px-8 md:px-12 py-4 bg-gold text-charcoal font-montserrat font-bold tracking-widest uppercase text-sm hover:bg-ivory transition-all duration-300"
          >
            Reserve a Table
          </motion.a>
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="px-8 md:px-12 py-4 border-2 border-gold text-gold font-montserrat font-bold tracking-widest uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-300"
          >
            Explore Menu
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-gold text-3xl">↓</div>
        </motion.div>
      </motion.div>
    </section>
  );
}
