import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: '',
      });
    }, 3000);
  };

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
      id="reserve"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal border-t border-gold/20"
    >
      <div className="max-w-3xl mx-auto">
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
              Book Your Experience
            </p>
            <div className="w-12 h-1 bg-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4">
            Make a Reservation
          </h2>
          <p className="text-ivory/60 font-light">
            Reserve your table at Elixer and prepare for an unforgettable evening
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {/* Name & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <label className="block text-ivory text-sm font-montserrat tracking-widest uppercase mb-3">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-gold/30 text-ivory px-6 py-4 focus:outline-none focus:border-gold transition-all duration-300 placeholder-ivory/30"
                placeholder="Your Name"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-ivory text-sm font-montserrat tracking-widest uppercase mb-3">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-gold/30 text-ivory px-6 py-4 focus:outline-none focus:border-gold transition-all duration-300 placeholder-ivory/30"
                placeholder="your.email@example.com"
              />
            </motion.div>
          </div>

          {/* Date & Time Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <label className="block text-ivory text-sm font-montserrat tracking-widest uppercase mb-3">
                Preferred Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-gold/30 text-ivory px-6 py-4 focus:outline-none focus:border-gold transition-all duration-300"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-ivory text-sm font-montserrat tracking-widest uppercase mb-3">
                Preferred Time *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-gold/30 text-ivory px-6 py-4 focus:outline-none focus:border-gold transition-all duration-300"
              />
            </motion.div>
          </div>

          {/* Guests */}
          <motion.div variants={itemVariants}>
            <label className="block text-ivory text-sm font-montserrat tracking-widest uppercase mb-3">
              Number of Guests *
            </label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full bg-white/5 border border-gold/30 text-ivory px-6 py-4 focus:outline-none focus:border-gold transition-all duration-300"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num.toString()}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Special Requests */}
          <motion.div variants={itemVariants}>
            <label className="block text-ivory text-sm font-montserrat tracking-widest uppercase mb-3">
              Special Requests (Optional)
            </label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              className="w-full bg-white/5 border border-gold/30 text-ivory px-6 py-4 focus:outline-none focus:border-gold transition-all duration-300 placeholder-ivory/30 resize-none"
              rows={4}
              placeholder="Any dietary restrictions, special occasions, or preferences?"
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants} className="pt-4">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gold text-charcoal font-montserrat font-bold tracking-widest uppercase transition-all duration-300 hover:bg-ivory"
            >
              {submitted ? 'Reservation Confirmed!' : 'Reserve Your Table'}
            </motion.button>
          </motion.div>

          {/* Confirmation Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-gold/20 border border-gold text-gold p-6 text-center text-sm font-montserrat tracking-wider"
            >
              Thank you for your reservation request. We will confirm your booking shortly.
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
