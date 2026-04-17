 import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Mail, MapPin, Phone, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/30 bg-card/40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>

<h3 className="font-display text-xl font-bold text-primary neon-text mb-4">Gadget Room</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
<span>adihandika154@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">

                <Phone className="w-4 h-4 text-primary" />
                <span>+62 853 2533 2589</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Kota Pekalongan, Jawa Tengah, Indonesia</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">{t('footer.policy')}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{t('footer.policy.text')}</p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">{t('footer.social')}</h4>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-2.5 glass glass-hover rounded-lg">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 mt-8 pt-6 text-center text-sm text-muted-foreground">
          © 2025 Gadget Room. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
