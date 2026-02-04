import { motion } from 'framer-motion';

export default function AboutSection() {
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
      id="about"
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
          {/* Left Column - Image */}
          <motion.div variants={itemVariants}>
            <img
              src="https://images.pexels.com/photos/1872892/pexels-photo-1872892.jpeg"
              alt="Elixer Restaurant Interior"
              className="w-full h-96 object-cover"
            />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div variants={containerVariants}>
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-1 bg-gold" />
                <p className="text-gold text-sm font-montserrat tracking-widest uppercase">
                  About Elixer
                </p>
              </div>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-8"
            >
              Crafted Excellence
            </motion.h2>

            <motion.div
              variants={containerVariants}
              className="space-y-6 text-ivory/80 font-light"
            >
              <motion.p variants={itemVariants}>
                At Elixer, we believe that fine dining is not merely about food—it's about 
                storytelling, craftsmanship, and the art of hospitality. Each dish that graces 
                our table is a testament to our unwavering commitment to excellence.
              </motion.p>

              <motion.p variants={itemVariants}>
                Our head chef sources only the finest, most pristine ingredients from around 
                the world. Every element is thoughtfully curated, every technique meticulously 
                executed. We honor traditional methods while embracing contemporary innovation.
              </motion.p>

              <motion.p variants={itemVariants}>
                The Elixer experience transcends the plate. From the moment you enter our doors, 
                you're enveloped in an atmosphere of refined elegance—where every detail, from 
                the ambiance to the service, whispers sophistication.
              </motion.p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-10">
              <motion.a
                href="#menu"
                whileHover={{ x: 10 }}
                className="text-gold font-montserrat font-semibold tracking-widest uppercase text-sm inline-block hover:text-ivory transition-colors duration-300"
              >
                Discover Our Philosophy →
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
