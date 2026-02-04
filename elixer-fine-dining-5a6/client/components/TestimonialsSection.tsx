import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Testimonial {
  name: string;
  role: string;
  rating: number;
  review: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Victoria Sterling',
    role: 'Michelin Inspector',
    rating: 5,
    review:
      'Elixer represents the pinnacle of culinary excellence. Every course is a masterpiece of flavor, presentation, and thoughtful execution. The restaurant deserves its place among the world\'s finest establishments.',
  },
  {
    name: 'James Richardson',
    role: 'Food Critic, The Times',
    rating: 5,
    review:
      'Chef Maurice has created something truly exceptional. The menu celebrates ingredients with reverence, and the service is impeccable. This is dining at its most refined.',
  },
  {
    name: 'Alexandra Chen',
    role: 'Fine Dining Enthusiast',
    rating: 5,
    review:
      'An unforgettable evening from start to finish. The ambiance, the cuisine, the wine selection—every detail speaks to a dedication to perfection. I cannot wait to return.',
  },
  {
    name: 'Thomas Beaumont',
    role: 'Luxury Travel Magazine',
    rating: 5,
    review:
      'Elixer transcends the definition of fine dining. It is an experience that engages all senses and leaves a lasting impression. A true destination restaurant.',
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal border-t border-gold/20"
    >
      <div className="max-w-4xl mx-auto">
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
              Testimonials
            </p>
            <div className="w-12 h-1 bg-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ivory">
            Cherished Moments
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 border border-gold/30 p-12 md:p-16 text-center"
          >
            {/* Star Rating */}
            <div className="flex justify-center gap-2 mb-8">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <span key={i} className="text-gold text-2xl">
                  ★
                </span>
              ))}
            </div>

            {/* Review Text */}
            <p className="text-ivory text-xl md:text-2xl font-serif font-light italic mb-10 leading-relaxed">
              "{currentTestimonial.review}"
            </p>

            {/* Author Info */}
            <div>
              <p className="text-gold font-montserrat font-bold tracking-widest uppercase text-lg">
                {currentTestimonial.name}
              </p>
              <p className="text-ivory/60 font-montserrat text-sm tracking-wider uppercase mt-2">
                {currentTestimonial.role}
              </p>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-4 mt-12">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsAutoPlay(false);
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'bg-gold w-8'
                    : 'bg-gold/40 hover:bg-gold/60'
                }`}
              />
            ))}
          </div>

          {/* Arrow Buttons */}
          <motion.button
            onClick={() =>
              setCurrentIndex(
                (prev) => (prev - 1 + testimonials.length) % testimonials.length
              )
            }
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-16 text-gold text-3xl hover:text-ivory transition-colors hidden md:block"
          >
            ‹
          </motion.button>

          <motion.button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-16 text-gold text-3xl hover:text-ivory transition-colors hidden md:block"
          >
            ›
          </motion.button>
        </div>
      </div>
    </section>
  );
}
