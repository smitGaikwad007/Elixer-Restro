import { motion } from 'framer-motion';

export default function Footer() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <footer className="bg-charcoal border-t border-gold/20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-serif font-bold text-gold mb-4 tracking-wider">
              ELIXER
            </h2>
            <p className="text-ivory/60 font-light text-sm leading-relaxed">
              Where culinary artistry meets refined hospitality. An experience beyond 
              ordinary dining.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-ivory font-montserrat font-bold tracking-widest uppercase text-sm mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              {['Menu', 'Chef', 'Gallery', 'Reservations', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-ivory/60 hover:text-gold transition-colors duration-300 text-sm font-light"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={itemVariants}>
            <h3 className="text-ivory font-montserrat font-bold tracking-widest uppercase text-sm mb-6">
              Hours
            </h3>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <p className="text-ivory/60">Tue - Thu</p>
                <p className="text-ivory">5:00 PM - 11:00 PM</p>
              </li>
              <li>
                <p className="text-ivory/60">Fri - Sat</p>
                <p className="text-ivory">5:00 PM - 12:00 AM</p>
              </li>
              <li>
                <p className="text-ivory/60">Sun</p>
                <p className="text-ivory">5:00 PM - 10:00 PM</p>
              </li>
              <li>
                <p className="text-ivory/60">Closed Mondays</p>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h3 className="text-ivory font-montserrat font-bold tracking-widest uppercase text-sm mb-6">
              Stay Updated
            </h3>
            <p className="text-ivory/60 text-sm font-light mb-4">
              Subscribe for exclusive updates and special events
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white/5 border border-gold/30 text-ivory text-sm px-4 py-2 focus:outline-none focus:border-gold transition-all duration-300 placeholder-ivory/30"
              />
              <button
                type="submit"
                className="w-full bg-gold/20 hover:bg-gold/40 text-gold font-montserrat font-semibold text-sm py-2 transition-all duration-300 tracking-wider uppercase"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div variants={itemVariants} className="border-t border-gold/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <motion.p
              variants={itemVariants}
              className="text-ivory/50 text-sm font-light text-center md:text-left"
            >
              © {new Date().getFullYear()} Elixer. All rights reserved.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gold text-sm font-montserrat tracking-widest uppercase"
            >
              Crafted with Excellence
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex gap-4 text-ivory/50 text-sm"
            >
              <a href="#" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
