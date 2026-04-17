import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { getPhoneById, formatPrice, brands, getPhoneShortDescription, getPhoneLongDescription } from '@/data/phones';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const PhoneDetail: React.FC = () => {
  const { phoneId } = useParams<{ phoneId: string }>();
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const phone = getPhoneById(phoneId || '');

  if (!phone) return <div className="min-h-screen bg-background flex items-center justify-center">Phone not found</div>;

  const brand = brands.find(b => b.id === phone.brand);
  const badgeConfig = {
    light: { color: 'bg-green-500/20 text-green-400 border-green-500/30', label: 'Entry Level', desc: t('badge.light.desc') },
    medium: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', label: 'Mid Range', desc: t('badge.medium.desc') },
    heavy: { color: 'bg-red-500/20 text-red-400 border-red-500/30', label: 'Heavy', desc: t('badge.heavy.desc') },
  };
  const badge = phone.tier === 'flagship'
    ? { color: 'bg-violet-500/20 text-violet-400 border-violet-500/30', label: 'Flagship', desc: t('badge.heavy.desc') }
    : badgeConfig[phone.badge];
  const finalPrice = phone.promoDiscount ? phone.price * (1 - phone.promoDiscount / 100) : phone.price;

  const specs = [
    { label: t('phone.processor'), value: phone.processor },
    { label: t('phone.screen'), value: phone.screen },
    { label: t('phone.ram'), value: phone.ram },
    { label: t('phone.storage'), value: phone.storage },
    { label: 'Battery', value: phone.battery },
    { label: 'Camera', value: phone.camera },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12 px-4 max-w-6xl mx-auto">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> {t('back')}
        </Button>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-8 flex items-center justify-center aspect-square"
          >
            <img referrerPolicy="no-referrer" src={phone.image} alt={phone.name} className="max-h-full max-w-full object-contain" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              {brand && <p className="text-sm text-muted-foreground mb-1">{brand.name}</p>}
              <h1 className="font-display text-3xl font-bold mb-3">{phone.name}</h1>
              <Badge className={badge.color}>{badge.label}</Badge>
            </div>

            <div>
              <p className="text-3xl font-display font-bold text-primary">{formatPrice(finalPrice)}</p>
              {phone.promoDiscount && (
                <p className="text-sm text-muted-foreground"><span className="line-through">{formatPrice(phone.price)}</span> <span className="text-destructive ml-2">{phone.promoDiscount}% OFF</span></p>
              )}
            </div>

            <p className="text-muted-foreground">{getPhoneShortDescription(phone, language)}</p>

            <div className="glass rounded-xl p-4">
              <h3 className="font-display font-semibold mb-3">{t('phone.recommendation')}</h3>
              <p className="text-sm text-muted-foreground">{badge.desc}</p>
            </div>

            <div className="glass rounded-xl p-4">
              <h3 className="font-display font-semibold mb-3">{t('phone.specs')}</h3>
              <div className="grid grid-cols-2 gap-3">
                {specs.map(s => (
                  <div key={s.label}>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="text-sm font-medium">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-primary text-primary-foreground font-display text-lg py-6 rounded-xl neon-border"
              onClick={() => navigate(`/checkout/${phone.id}`)}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {t('phone.checkout')}
            </Button>
          </motion.div>
        </div>

        <div className="glass rounded-2xl p-8 mb-12">
          <h2 className="font-display text-2xl font-bold mb-4">{t('phone.fullDescription')}</h2>
          <p className="text-muted-foreground leading-relaxed">{getPhoneLongDescription(phone, language)}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PhoneDetail;
