import { motion } from 'framer-motion';
import { useState } from 'react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    name: 'Starters',
    items: [
      {
        name: 'Oysters Elixer',
        description: 'Fresh oysters with champagne mignonette and gold leaf',
        price: '$28',
      },
      {
        name: 'Foie Gras Terrine',
        description: 'Pan-seared foie gras with brioche and truffle essence',
        price: '$35',
      },
      {
        name: 'Caviar Service',
        description: 'Premium Beluga caviar with mother of pearl spoon',
        price: '$45',
      },
    ],
  },
  {
    name: 'Main Course',
    items: [
      {
        name: 'Prime Wagyu Ribeye',
        description: 'Japanese A5 Wagyu with seasonal truffles and demi-glace',
        price: '$85',
      },
      {
        name: 'Dover Sole Meunière',
        description: 'Whole Dover sole with brown butter and lemon beurre blanc',
        price: '$72',
      },
      {
        name: 'Lamb Shoulder',
        description: 'Slow-roasted lamb with mint sauce and spring vegetables',
        price: '$68',
      },
    ],
  },
  {
    name: 'Chef\'s Tasting',
    items: [
      {
        name: 'Elixer Omakase',
        description: 'Chef\'s selection of the finest sashimi and nigiri (16 pieces)',
        price: '$120',
      },
      {
        name: 'Tasting Menu Supreme',
        description: '7-course progressive tasting with wine pairings',
        price: '$165',
      },
      {
        name: 'Prestige Experience',
        description: '10-course pinnacle experience with exclusive preparations',
        price: '$225',
      },
    ],
  },
  {
    name: 'Desserts',
    items: [
      {
        name: 'Dark Chocolate Sphere',
        description: 'Molten dark chocolate with vanilla bean ice cream',
        price: '$18',
      },
      {
        name: 'Champagne Panna Cotta',
        description: 'Silky panna cotta with fresh berries and edible gold',
        price: '$16',
      },
      {
        name: 'Soufflé Grand Marnier',
        description: 'Classic soufflé with orange liqueur and whipped cream',
        price: '$17',
      },
    ],
  },
  {
    name: 'Wine & Spirits',
    items: [
      {
        name: 'Bordeaux Selection',
        description: 'Curated collection from the finest vintages',
        price: 'From $80',
      },
      {
        name: 'Burgundy Treasures',
        description: 'Exceptional Pinot Noir and Chardonnay pairings',
        price: 'From $95',
      },
      {
        name: 'Champagne & Sparkling',
        description: 'Vintage Krug, Cristal, and rare selections',
        price: 'From $120',
      },
    ],
  },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0);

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
      id="menu"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal border-t border-gold/20"
    >
      <div className="max-w-6xl mx-auto">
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
              Signature Menu
            </p>
            <div className="w-12 h-1 bg-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ivory mb-4">
            Culinary Artistry
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {menuData.map((category, index) => (
            <motion.button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 font-montserrat font-semibold tracking-widest uppercase text-sm transition-all duration-300 ${
                activeCategory === index
                  ? 'text-charcoal bg-gold'
                  : 'text-gold border border-gold/50 hover:border-gold'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          variants={containerVariants}
          className="space-y-8"
        >
          {menuData[activeCategory].items.map((item) => (
            <motion.div
              key={item.name}
              variants={itemVariants}
              whileHover={{ x: 10 }}
              className="border-b border-gold/20 pb-8 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-serif text-ivory font-semibold mb-2 group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-ivory/60 font-light text-base">
                    {item.description}
                  </p>
                </div>
                <div className="text-gold font-montserrat font-bold text-lg ml-4 whitespace-nowrap mt-1">
                  {item.price}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
