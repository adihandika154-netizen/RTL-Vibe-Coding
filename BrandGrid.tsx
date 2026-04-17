import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { brands } from '@/data/phones';
import { motion } from 'framer-motion';

const BrandGrid: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id="brands" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary neon-text mb-3">
            {t('brands.title')}
          </h2>
          <p className="text-muted-foreground text-lg">{t('brands.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigate(`/brand/${brand.id}`)}
              className="glass glass-hover rounded-2xl p-6 cursor-pointer flex flex-col items-center justify-center gap-4 aspect-square group"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                <span className="font-display text-2xl sm:text-3xl font-bold text-foreground/70 group-hover:text-primary transition-colors select-none">
                  {brand.name.charAt(0)}
                </span>
              </div>
              <span className="font-display text-sm sm:text-base font-semibold text-foreground/80 group-hover:text-primary transition-colors">
                {brand.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;
