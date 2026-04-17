import React, { useState } from 'react';

import { useLanguage } from '@/context/LanguageContext';
import { useCompare } from '@/context/CompareContext';
import { getAllPhones, Phone, formatPrice, getPhoneFeature } from '@/data/phones';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Plus } from 'lucide-react';

const ComparePage: React.FC = () => {
  const { language, t } = useLanguage();
  const { selectedPhones: selected, addPhone, removePhone, clearPhones } = useCompare();
  const [search, setSearch] = useState('');
  const allPhones = getAllPhones();

  const interpolate = (template: string, values: Record<string, string | number>) => {
    return Object.entries(values).reduce(
      (text, [key, value]) => text.replace(new RegExp(`\{${key}\}`, 'g'), String(value)),
      template
    );
  };

  const compareStatus = () => {
    if (selected.length === 1) {
      return interpolate(t('compare.needMore'), { count: 1 });
    }

    if (selected.length >= 2) {
      return interpolate(t('compare.status'), { count: selected.length });
    }

    return '';
  };

const filtered: Phone[] = search.length >= 2
    ? allPhones.filter((p: Phone) => p.name.toLowerCase().includes(search.toLowerCase()) && !selected.find(s => s.id === p.id))
    : [];


  const specRows = [
    { label: t('phone.price'), get: (p: Phone) => formatPrice(p.price) },
    { label: t('phone.processor'), get: (p: Phone) => p.processor },
    { label: t('phone.screen'), get: (p: Phone) => p.screen },
    { label: t('phone.ram'), get: (p: Phone) => p.ram },
    { label: t('phone.storage'), get: (p: Phone) => p.storage },
    { label: 'Battery', get: (p: Phone) => p.battery },
    { label: 'Camera', get: (p: Phone) => p.camera },
    { label: t('phone.feature'), get: (p: Phone) => getPhoneFeature(p, language) },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12 px-4 max-w-6xl mx-auto">
        <h1 className="font-display text-3xl font-bold mb-2">{t('compare.title')}</h1>
        <p className="text-muted-foreground mb-6">{t('compare.select')}</p>

        {selected.length > 0 && (
          <p className="text-sm text-muted-foreground mb-6">
            {compareStatus()}
          </p>
        )}

        {selected.length >= 2 && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Button variant="secondary" size="sm" onClick={clearPhones}>
              {t('compare.reset')}
            </Button>
          </div>
        )}

        {selected.length < 3 && (
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder={t('search.placeholder')} value={search} onChange={e => setSearch(e.target.value)} className="pl-10 bg-card/60 border-border/50" />
            {filtered.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 glass rounded-xl border border-border/50 max-h-60 overflow-y-auto z-20">
                {filtered.slice(0, 10).map(p => (
                  <button key={p.id} onClick={() => addPhone(p)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 text-left">
                    <img referrerPolicy="no-referrer" src={p.image} alt={p.name} className="w-8 h-8 object-contain" />
                    <div>
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{formatPrice(p.price)}</p>
                    </div>
                    <Plus className="w-4 h-4 ml-auto text-primary" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {selected.length >= 2 ? (
          <div className="glass rounded-2xl overflow-hidden">
            <div className="grid" style={{ gridTemplateColumns: `180px repeat(${selected.length}, 1fr)` }}>
              <div className="p-4 border-b border-border/30" />
              {selected.map(p => (
                <div key={p.id} className="p-4 border-b border-border/30 text-center relative">
                  <button onClick={() => removePhone(p.id)} className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted/50">
                    <X className="w-3 h-3" />
                  </button>
                  <img referrerPolicy="no-referrer" src={p.image} alt={p.name} className="w-20 h-20 object-contain mx-auto mb-2" />
                  <p className="font-display font-semibold text-sm">{p.name}</p>
                </div>
              ))}
              {specRows.map((row, i) => (
                <React.Fragment key={i}>
                  <div className={`p-3 text-sm font-medium text-muted-foreground ${i % 2 === 0 ? 'bg-muted/20' : ''}`}>{row.label}</div>
                  {selected.map(p => (
                    <div key={p.id} className={`p-3 text-sm text-center ${i % 2 === 0 ? 'bg-muted/20' : ''}`}>{row.get(p)}</div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        ) : (
          <div className="glass rounded-2xl p-12 text-center">
            <p className="text-muted-foreground text-lg font-medium mb-2">{t('compare.empty')}</p>

          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ComparePage;
