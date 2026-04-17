import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { searchPhones } from '@/data/phones';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhoneCard from '@/components/PhoneCard';
import { Input } from '@/components/ui/input';
import { Search as SearchIcon } from 'lucide-react';

const SearchPage: React.FC = () => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const results = useMemo(() => query.length >= 2 ? searchPhones(query) : [], [query]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12 px-4 max-w-6xl mx-auto">
        <h1 className="font-display text-3xl font-bold mb-6">{t('search.title')}</h1>
        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder={t('search.placeholder')}
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="pl-12 py-6 text-lg bg-card/60 border-border/50 rounded-xl"
            autoFocus
          />
        </div>
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((phone, i) => <PhoneCard key={phone.id} phone={phone} index={i} />)}
          </div>
        ) : query.length >= 2 ? (
          <p className="text-center text-muted-foreground py-12">{t('search.noResults')}</p>
        ) : null}
      </div>
      <Footer />
    </div>
  );
};

export default SearchPage;
