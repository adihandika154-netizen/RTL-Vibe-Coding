import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useCompare } from '@/context/CompareContext';

import { Phone, formatPrice, getPhoneShortDescription } from '@/data/phones';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { GitCompare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';


interface PhoneCardProps {
  phone: Phone;
  index?: number;
}

const PhoneCard: React.FC<PhoneCardProps> = ({ phone, index = 0 }) => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const { selectedPhones, addPhone } = useCompare();
  const { toast } = useToast();

  const interpolate = (template: string, values: Record<string, string | number>) => {
    return Object.entries(values).reduce(
      (text, [key, value]) => text.replace(new RegExp(`\{${key}\}`, 'g'), String(value)),
      template
    );
  };

  const badgeConfig = {
    light: { color: 'bg-green-500/20 text-green-400 border-green-500/30', label: 'Entry Level', emoji: '🟢' },
    medium: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', label: 'Mid Range', emoji: '🟡' },
    heavy: { color: 'bg-red-500/20 text-red-400 border-red-500/30', label: 'Heavy', emoji: '🔴' },
  };

  const badge = phone.tier === 'flagship'
    ? { color: 'bg-violet-500/20 text-violet-400 border-violet-500/30', label: 'Flagship', emoji: '🟣' }
    : badgeConfig[phone.badge];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onClick={() => navigate(`/phone/${phone.id}`)}
      className="glass glass-hover rounded-2xl overflow-hidden cursor-pointer group"
    >
      <div className="aspect-square bg-gradient-to-b from-muted/30 to-muted/10 p-4 flex items-center justify-center relative overflow-hidden">
        <img referrerPolicy="no-referrer"
          src={phone.image}
          alt={phone.name}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {phone.promoDiscount && (
          <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-lg">
            {phone.promoDiscount}% OFF
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-sm sm:text-base line-clamp-2">{phone.name}</h3>
          <Badge className={`${badge.color} text-xs shrink-0`}>
            {badge.emoji} {badge.label}
          </Badge>
        </div>
        <p className="text-primary font-display font-bold text-lg">
          {formatPrice(phone.promoDiscount ? phone.price * (1 - phone.promoDiscount / 100) : phone.price)}
          {phone.promoDiscount && (
            <span className="text-xs text-muted-foreground line-through ml-2 font-normal">{formatPrice(phone.price)}</span>
          )}
        </p>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>{phone.processor}</p>
          <p>{phone.ram} | {phone.storage} | {phone.screen}</p>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2">{getPhoneShortDescription(phone, language)}</p>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full mt-2 h-8 text-xs border-primary/50 hover:bg-primary/5"
          onClick={(e) => {
            e.stopPropagation();
            const alreadySelected = selectedPhones.some(p => p.id === phone.id);
            const nextCount = alreadySelected ? selectedPhones.length : selectedPhones.length + 1;
            if (!alreadySelected && selectedPhones.length < 3) {
              addPhone(phone);
            }

            if (nextCount === 1) {
              toast({
                title: interpolate(t('compare.addedTitle'), { count: '1/3' }),
                description: interpolate(t('compare.addedDescription'), { needed: 1 }),
              });
            } else if (nextCount >= 2) {
              toast({
                title: interpolate(t('compare.readyTitle'), { count: `${nextCount}/3` }),
                description: t('compare.readyDescription'),
                action: (
                  <Button variant="default" size="sm" onClick={() => navigate('/compare')}>
                    {t('compare.actionButton')}
                  </Button>
                ),
              });
            }
          }}
        >
          <GitCompare className="w-3 h-3 mr-1" />
          {t('phone.compare')}
        </Button>

      </div>
    </motion.div>
  );
};


export default PhoneCard;
