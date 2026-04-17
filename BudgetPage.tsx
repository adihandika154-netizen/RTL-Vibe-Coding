import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { categoryLabels, CategoryKey } from '@/data/categories';
import { getAllPhones, brands, UsageBadge } from '@/data/phones';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhoneCard from '@/components/PhoneCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles } from 'lucide-react';

const BudgetPage: React.FC = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [minBudget, setMinBudget] = useState('');

  const [maxBudget, setMaxBudget] = useState('');
  const [usage, setUsage] = useState<UsageBadge | 'all'>('all');
  const [brandPref, setBrandPref] = useState('all');

  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    const minNum = Number(minBudget);
    const maxNum = Number(maxBudget);
    if (!minBudget.trim() || !maxBudget.trim() || isNaN(minNum) || isNaN(maxNum) || minNum >= maxNum || minNum < 0) {
      toast({
        variant: "destructive",
        title: t('budget.validation') as string,
      });
      return;
    }
    setSearched(true);
  };

  const results = useMemo(() => {

    if (!searched) return [];
    const all = getAllPhones();
    return all.filter(p => {
      const min = minBudget ? parseInt(minBudget) : 0;
      const max = maxBudget ? parseInt(maxBudget) : Infinity;
      if (p.price < min || p.price > max) return false;
      if (usage !== 'all' && p.badge !== usage) return false;
      if (brandPref !== 'all' && p.brand !== brandPref) return false;
      return true;
    }).sort((a, b) => a.price - b.price);
  }, [searched, minBudget, maxBudget, usage, brandPref]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <Sparkles className="w-10 h-10 text-primary mx-auto mb-3" />
          <h1 className="font-display text-3xl font-bold mb-2">{t('budget.title')}</h1>
          <p className="text-muted-foreground">{t('budget.subtitle')}</p>
        </div>

        <div className="glass rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t('budget.min')}</label>
              <Input type="number" placeholder="1000000" value={minBudget} onChange={e => setMinBudget(e.target.value.replace(/\D/g, ''))} className="bg-card/60 border-border/50" />
              <p className="text-xs text-muted-foreground mt-1">Angka saja tanpa koma/titik (contoh: 1000000)</p>
            </div>

            <div>

              <label className="text-sm text-muted-foreground mb-1 block">{t('budget.max')}</label>
              <Input type="number" placeholder="50000000" value={maxBudget} onChange={e => setMaxBudget(e.target.value.replace(/\D/g, ''))} className="bg-card/60 border-border/50" />
              <p className="text-xs text-muted-foreground mt-1">Angka saja tanpa koma/titik (contoh: 50000000)</p>
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t('budget.usage')}</label>
              <Select value={usage} onValueChange={(v) => setUsage(v as UsageBadge | 'all')}>
                <SelectTrigger className="bg-card/60 border-border/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('budget.allBrands')}</SelectItem>
                  <SelectItem value="light">🟢 {categoryLabels.entry}</SelectItem>
                  <SelectItem value="medium">🟡 {categoryLabels.mid}</SelectItem>
                  <SelectItem value="heavy">🟣 {categoryLabels.flagship}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t('budget.brand')}</label>
              <Select value={brandPref} onValueChange={setBrandPref}>
                <SelectTrigger className="bg-card/60 border-border/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('budget.allBrands')}</SelectItem>
                  {brands.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button onClick={handleSearch} className="w-full bg-primary text-primary-foreground font-display neon-border">
            <Sparkles className="w-4 h-4 mr-2" /> {t('budget.find')}
          </Button>

        </div>

        {searched && (
          <>
            <h2 className="font-display text-xl font-bold mb-4">{t('budget.results')} ({results.length})</h2>
            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {results.map((phone, i) => <PhoneCard key={phone.id} phone={phone} index={i} />)}
              </div>
            ) : (
              <div className="glass rounded-2xl p-12 text-center">
                <p className="text-muted-foreground">{t('budget.noResults')}</p>
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default BudgetPage;
