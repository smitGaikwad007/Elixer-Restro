import { motion } from 'framer-motion';

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  details?: string;
}

const contactInfo: ContactInfo[] = [
  {
    icon: '📍',
    label: 'Address',
    value: '1247 Park Avenue',
    details: 'New York, NY 10128',
  },
  {
    icon: '📞',
    label: 'Reservations',
    value: '+1 (212) 555-0123',
    details: 'Open Daily: 5PM - 11PM',
  },
  {
    icon: '✉️',
    label: 'Email',
    value: 'hello@elixer.restaurant',
    details: 'Response within 2 hours',
  },
  {
    icon: '🕐',
    label: 'Hours',
    value: 'Dinner Service',
    details: 'Tuesday - Sunday: 5PM - 11PM',
  },
];

export default function ContactSection() {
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
    <section
      id="contact"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal border-t border-gold/20"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20"
        >
          {/* Left Column - Contact Info */}
          <motion.div variants={containerVariants}>
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-1 bg-gold" />
                <p className="text-gold text-sm font-montserrat tracking-widest uppercase">
                  Get in Touch
                </p>
              </div>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-12"
            >
              Visit Elixer
            </motion.h2>

            {/* Contact Cards */}
            <motion.div variants={containerVariants} className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="border-l-4 border-gold/50 pl-8 hover:border-gold transition-all duration-300"
                >
                  <div className="text-4xl mb-3">{info.icon}</div>
                  <p className="text-gold text-sm font-montserrat tracking-widest uppercase mb-2">
                    {info.label}
                  </p>
                  <p className="text-ivory text-xl font-serif font-semibold">
                    {info.value}
                  </p>
                  {info.details && (
                    <p className="text-ivory/60 text-sm font-light mt-2">
                      {info.details}
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="mt-12 flex gap-6">
              {['f', 'I', 't', 'p'].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 border border-gold/50 text-gold flex items-center justify-center font-serif text-xl hover:border-gold hover:bg-gold/10 transition-all duration-300"
                >
                  {social}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Map */}
          <motion.div
            variants={itemVariants}
            className="h-96 md:h-full min-h-96 rounded-2xl overflow-hidden border border-gold/20 shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290255!2d-73.9712!3d40.7748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f63cfb0645%3A0x247049d6b5313b99!2s1247%20Park%20Ave%2C%20New%20York%2C%20NY%2010128!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
