import { motion } from 'framer-motion';

export default function ChefSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="chef"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal border-t border-gold/20"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center"
        >
          {/* Left Column - Content */}
          <motion.div variants={containerVariants} className="order-2 md:order-1">
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-1 bg-gold" />
                <p className="text-gold text-sm font-montserrat tracking-widest uppercase">
                  Head Chef
                </p>
              </div>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-8"
            >
              Chef Maurice
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-ivory/80 font-light text-lg mb-8 leading-relaxed"
            >
              With over 25 years of culinary mastery across Michelin-starred establishments 
              in Paris, Tokyo, and New York, Chef Maurice brings a refined sensibility to 
              every plate that leaves our kitchen.
            </motion.p>

            {/* Quote */}
            <motion.div
              variants={itemVariants}
              className="border-l-4 border-gold pl-8 mb-10"
            >
              <p className="text-ivory/90 text-lg font-serif italic">
                "Cuisine is not about innovation for its own sake. It's about understanding 
                the soul of an ingredient, respecting its essence, and presenting it with 
                utmost reverence to those who share our table."
              </p>
              <p className="text-gold font-montserrat font-semibold mt-4">
                — Chef Maurice
              </p>
            </motion.div>

            <motion.a
              variants={itemVariants}
              href="#menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block px-8 py-4 bg-gold text-charcoal font-montserrat font-bold tracking-widest uppercase text-sm hover:bg-ivory transition-all duration-300"
            >
              View Tasting Menu
            </motion.a>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div variants={itemVariants} className="order-1 md:order-2">
            <img
              src="https://images.pexels.com/photos/32742923/pexels-photo-32742923.jpeg"
              alt="Chef Maurice"
              className="w-full h-96 md:h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
