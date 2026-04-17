 import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { categoryLabels, CategoryKey } from '@/data/categories';
import { useLanguage } from '@/context/LanguageContext';
import { brands, getPhonesByBrand, Tier } from '@/data/phones';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhoneCard from '@/components/PhoneCard';
import PromoSection from '@/components/PromoSection';
import { ArrowLeft, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const BrandPage: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [tier, setTier] = useState<Tier | 'all'>('all');
  const [search, setSearch] = useState('');

  const brand = brands.find(b => b.id === brandId);
  const allPhones = useMemo(() => getPhonesByBrand(brandId || ''), [brandId]);

  const filtered = useMemo(() => {
    let result = allPhones;
    if (tier !== 'all') result = result.filter(p => p.tier === tier);
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    return result;
  }, [allPhones, tier, search]);

  const tierLabels: Record<Tier | 'all', string> = {
    all: t('budget.allBrands') || 'All',
    entry: categoryLabels.entry,
    mid: categoryLabels.mid,
    high: categoryLabels.high,
    flagship: categoryLabels.flagship,
  } as const;

  const tiers: { value: Tier | 'all'; label: string }[] = [
    { value: 'all', label: tierLabels.all },
    { value: 'entry', label: tierLabels.entry },
    { value: 'mid', label: tierLabels.mid },
    { value: 'high', label: tierLabels.high },
    { value: 'flagship', label: tierLabels.flagship },
  ];

  if (!brand) return <div className="min-h-screen bg-background flex items-center justify-center">Brand not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12 px-4 max-w-6xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" /> {t('back')}
        </Button>

        <div className="flex items-center gap-4 mb-6">
          <img referrerPolicy="no-referrer" src={brand.logo} alt={brand.name} className="w-10 h-10 object-contain brightness-0 invert" />
          <h1 className="font-display text-3xl font-bold">{t('phonesFrom')} {brand.name}</h1>
        </div>

        <PromoSection phones={allPhones} />

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t('search.placeholder')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 bg-card/60 border-border/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {tiers.map(t => (
              <Button
                key={t.value}
                variant={tier === t.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTier(t.value)}
                className={tier === t.value ? 'bg-primary text-primary-foreground' : 'border-border/50'}
              >
                {t.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((phone, i) => (
            <PhoneCard key={phone.id} phone={phone} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">{t('search.noResults')}</p>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default BrandPage;
