import React, { useState, useEffect } from 'react';

import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { getPhoneById, formatPrice } from '@/data/phones';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CreditCard, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const REFERRAL_CODES: Record<string, number> = {
  '4450ui97t': 10,
  '0gih8795ho9': 15,
  '35ugd5jy8': 25,
};

const paymentMethods = {
  international: ['Visa', 'Mastercard', 'PayPal', 'Apple Pay'],
  local: ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'BCA VA', 'Mandiri VA', 'BRI VA', 'BNI VA'],
};

const CheckoutPage: React.FC = () => {
  const { phoneId } = useParams<{ phoneId: string }>();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const phone = getPhoneById(phoneId || '');

  const [referral, setReferral] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [referralError, setReferralError] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', address: '', phone: '' });
  const [countryCode, setCountryCode] = useState('+62');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    setForm(prev => ({ ...prev, phone: countryCode + phoneNumber }));
  }, [countryCode, phoneNumber]);

  const countries = [
    { value: '+62', label: 'Indonesia (+62)' },
    { value: '+1', label: 'USA/Canada (+1)' },
    { value: '+44', label: 'UK (+44)' },
    { value: '+33', label: 'France (+33)' },
    { value: '+49', label: 'Germany (+49)' },
    { value: '+91', label: 'India (+91)' },
    { value: '+86', label: 'China (+86)' },
    { value: '+81', label: 'Japan (+81)' },
    { value: '+82', label: 'South Korea (+82)' },
    { value: '+84', label: 'Vietnam (+84)' },
    { value: '+61', label: 'Australia (+61)' },
    { value: '+64', label: 'New Zealand (+64)' },
    { value: '+52', label: 'Mexico (+52)' },
    { value: '+55', label: 'Brazil (+55)' },
    { value: '+54', label: 'Argentina (+54)' },
    { value: '+27', label: 'South Africa (+27)' },
    { value: '+234', label: 'Nigeria (+234)' },
    { value: '+966', label: 'Saudi Arabia (+966)' },
    { value: '+971', label: 'UAE (+971)' },
    { value: '+880', label: 'Bangladesh (+880)' },
    // Add more as needed from user list
  ];


  const [formError, setFormError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showMockup, setShowMockup] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [errorDialogTitle, setErrorDialogTitle] = useState('');
  const [errorDialogMessage, setErrorDialogMessage] = useState('');

  if (!phone) return <div className="min-h-screen bg-background flex items-center justify-center">Phone not found</div>;

  const basePrice = phone.promoDiscount ? phone.price * (1 - phone.promoDiscount / 100) : phone.price;
  const referralDiscount = appliedCode ? REFERRAL_CODES[appliedCode] || 0 : 0;
  const discountAmount = basePrice * (referralDiscount / 100);
  const afterDiscount = basePrice - discountAmount;
  const shippingCost = Math.round(basePrice * 0.0025);
  const total = afterDiscount + shippingCost;

  const applyReferral = () => {
    if (!referral.trim()) { setAppliedCode(null); setReferralError(false); return; }
    if (REFERRAL_CODES[referral.trim()]) {
      setAppliedCode(referral.trim());
      setReferralError(false);
    } else {
      setAppliedCode(null);
      setReferralError(true);
    }
  };

  const handleNameChange = (value: string) => {
    setForm({ ...form, name: value.toUpperCase() });
  };

  const handlePay = () => {
    setFormError('');
    setEmailError('');
    setPaymentError('');
    setShowErrorDialog(false);
    setErrorDialogTitle('');
    setErrorDialogMessage('');

    const formInvalid = !form.name.trim() || !form.email.trim() || !form.address.trim() || !countryCode || !phoneNumber.trim() || !/^\d+$/.test(phoneNumber);
    const paymentInvalid = !selectedPayment;

    if (formInvalid) {
      setFormError(t('checkout.required'));
    }
    if (paymentInvalid) {
      setPaymentError(t('checkout.paymentRequired'));
    }

    if (formInvalid || paymentInvalid) {
      if (formInvalid && paymentInvalid) {
        setErrorDialogTitle(t('checkout.errorTitle'));
        setErrorDialogMessage(t('checkout.buyerAndPaymentRequired'));
      } else if (formInvalid) {
        setErrorDialogTitle(t('checkout.errorTitle'));
        setErrorDialogMessage(t('checkout.required'));
      } else {
        setErrorDialogTitle(t('checkout.errorTitle'));
        setErrorDialogMessage(t('checkout.paymentRequired'));
      }
      setShowErrorDialog(true);
      return;
    }

    if (!form.email.trim().endsWith('@gmail.com')) {
      setEmailError(t('checkout.emailInvalid'));
      return;
    }

    setShowMockup(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-12 px-4 max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> {t('back')}
        </Button>

        <h1 className="font-display text-3xl font-bold mb-8">{t('checkout.title')}</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-semibold text-lg">Data Pembeli</h2>
              {formError && (
                <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-lg p-3">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {formError}
                </div>
              )}
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('checkout.name')}</label>
                <Input
                  type="text"
                  value={form.name}
                  onChange={e => handleNameChange(e.target.value)}
                  className="bg-card/60 border-border/50 uppercase"
                  placeholder="NAMA LENGKAP"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('checkout.email')}</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={e => { setForm({ ...form, email: e.target.value }); setEmailError(''); }}
                  className="bg-card/60 border-border/50"
                  placeholder="contoh@gmail.com"
                />
                {emailError && (
                  <p className="text-destructive text-xs mt-1">{emailError}</p>
                )}
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('checkout.address')}</label>
                <Input
                  type="text"
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  className="bg-card/60 border-border/50"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">{t('checkout.countryCode')}</label>
                  <Select value={countryCode} onValueChange={(v) => setCountryCode(v)}>
                    <SelectTrigger className="bg-card/60 border-border/50 h-[42px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                          {country.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">{t('checkout.phoneNumber')}</label>
                  <Input
                    type="tel"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="858033378"
                    className="bg-card/60 border-border/50"
                  />
                </div>
              </div>
            </div>


            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-semibold text-lg">{t('checkout.referral')}</h2>
              <div className="flex gap-2">
                <Input
                  placeholder={t('checkout.referral.placeholder')}
                  value={referral}
                  onChange={e => { setReferral(e.target.value); setReferralError(false); setAppliedCode(null); }}
                  className="bg-card/60 border-border/50"
                />
                <Button onClick={applyReferral} variant="outline" className="border-primary/50 text-primary shrink-0">Apply</Button>
              </div>
              {appliedCode && (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <CheckCircle className="w-4 h-4" />
                  {t('checkout.referral.success')} ({referralDiscount}%)
                </div>
              )}
              {referralError && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <XCircle className="w-4 h-4" />
                  {t('checkout.referral.invalid')}
                </div>
              )}
            </div>

            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-semibold text-lg">{t('checkout.payment')}</h2>
              <div>
                <p className="text-xs text-muted-foreground mb-2">{t('checkout.international')}</p>
                <div className="grid grid-cols-4 gap-2">
                  {paymentMethods.international.map(m => (
                    <button
                      key={m}
                      onClick={() => {
                        setSelectedPayment(m);
                        setPaymentError('');
                      }}
                      className={`glass rounded-lg p-3 text-xs text-center transition-all ${selectedPayment === m ? 'border-primary neon-border' : 'border-border/30'}`}
                    >
                      <CreditCard className="w-5 h-5 mx-auto mb-1" />
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">{t('checkout.local')}</p>
                <div className="grid grid-cols-4 gap-2">
                  {paymentMethods.local.map(m => (
                    <button
                      key={m}
                      onClick={() => {
                        setSelectedPayment(m);
                        setPaymentError('');
                      }}
                      className={`glass rounded-lg p-3 text-xs text-center transition-all ${selectedPayment === m ? 'border-primary neon-border' : 'border-border/30'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              {paymentError && (
                <p className="text-destructive text-xs mt-3">{paymentError}</p>
              )}
            </div>
          </div>

          <div>
            <div className="glass rounded-2xl p-6 sticky top-24">
              <h2 className="font-display font-semibold text-lg mb-4">{t('checkout.summary')}</h2>
              <div className="flex gap-4 mb-4">
                <img referrerPolicy="no-referrer" src={phone.image} alt={phone.name} className="w-20 h-20 object-contain" />
                <div>
                  <p className="font-semibold">{phone.name}</p>
                  <p className="text-sm text-muted-foreground">{phone.processor}</p>
                  <p className="text-sm text-muted-foreground">{phone.ram} | {phone.storage}</p>
                </div>
              </div>

              <div className="space-y-3 border-t border-border/30 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-white">{t('checkout.subtotal')}</span>
                  <span className="text-white">{formatPrice(basePrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('checkout.discount')}</span>
                  <span className={discountAmount > 0 ? 'text-green-400' : 'text-muted-foreground'}>
                    {discountAmount > 0 ? `- ${formatPrice(discountAmount)}` : t('checkout.free')}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('checkout.shipping')}</span>
                  <span className="text-red-400">+{formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-lg font-display font-bold border-t border-border/30 pt-3">
                  <span className="text-white">{t('checkout.total')}</span>
                  <span className="text-white">{formatPrice(total)}</span>
                </div>
              </div>

              <Button
                onClick={handlePay}
                className="w-full mt-6 bg-primary text-primary-foreground font-display text-lg py-6 rounded-xl neon-border"
              >
                {t('checkout.pay')}
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      <AlertDialog open={showMockup} onOpenChange={setShowMockup}>
        <AlertDialogContent className="glass border-border/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">{t('checkout.mockup.title')}</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              {t('checkout.mockup.message')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction className="bg-primary text-primary-foreground">
              {t('checkout.mockup.ok')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showErrorDialog} onOpenChange={setShowErrorDialog}>
        <AlertDialogContent className="glass border-border/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">{errorDialogTitle}</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              {errorDialogMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction className="bg-primary text-primary-foreground">
              {t('checkout.ok')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CheckoutPage;
