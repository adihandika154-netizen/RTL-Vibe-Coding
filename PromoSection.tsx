import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Phone, formatPrice } from '@/data/phones';

import { motion } from 'framer-motion';
import { Flame, Clock } from 'lucide-react';

interface PromoSectionProps {
  phones: Phone[];
}

const PromoSection: React.FC<PromoSectionProps> = ({ phones }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const promoPhones = phones.filter(p => p.promoDiscount);
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (promoPhones.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 rounded-2xl overflow-hidden neon-border"
      style={{
        background: 'linear-gradient(135deg, hsl(0 84% 15% / 0.5), hsl(30 90% 15% / 0.5), hsl(0 84% 15% / 0.5))',
      }}
    >
      <div className="p-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-orange-400" />
            <h3 className="font-display text-xl font-bold text-orange-400">{t('promo.title')}</h3>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{t('promo.ends')}</span>
            <div className="flex gap-1">
              {[
                { val: timeLeft.hours, label: t('promo.hours') },
                { val: timeLeft.minutes, label: t('promo.minutes') },
                { val: timeLeft.seconds, label: t('promo.seconds') },
              ].map((item, i) => (
                <React.Fragment key={i}>
                  <div className="bg-background/50 rounded-lg px-2 py-1 text-center min-w-[48px]">
                    <div className="font-display font-bold text-lg">{String(item.val).padStart(2, '0')}</div>
                    <div className="text-[10px] text-muted-foreground">{item.label}</div>
                  </div>
                  {i < 2 && <span className="text-xl font-bold self-start pt-1">:</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {promoPhones.map(phone => (
            <div key={phone.id} className="flex-shrink-0 w-48 glass rounded-xl p-3 cursor-pointer hover:scale-[1.02] transition-transform" onClick={() => navigate(`/checkout/${phone.id}`)}>
              <div className="aspect-square bg-muted/20 rounded-lg p-2 mb-2 flex items-center justify-center">
                <img referrerPolicy="no-referrer" src={phone.image} alt={phone.name} className="max-h-full object-contain" loading="lazy" />
              </div>
              <p className="font-semibold text-sm truncate">{phone.name}</p>
              <p className="text-primary font-bold text-sm">{formatPrice(phone.price * (1 - phone.promoDiscount! / 100))}</p>
              <p className="text-xs text-muted-foreground line-through">{formatPrice(phone.price)}</p>
              <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded-full">{phone.promoDiscount}% OFF</span>
            </div>
          ))}

        </div>
      </div>
    </motion.div>
  );
};

export default PromoSection;
