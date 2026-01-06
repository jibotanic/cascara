'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { Button, Input, Card, Badge } from '@/components/ui';
import { TimeSlot, CustomerInfo } from '@/lib/types';

// Generate time slots
function generateTimeSlots(): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  for (let hour = 9; hour < 18; hour++) {
    for (const minute of [0, 30]) {
      if (hour < currentHour || (hour === currentHour && minute <= currentMinute)) continue;
      slots.push({
        id: `slot-${hour}-${minute}`,
        time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
        available: Math.random() > 0.2,
        remainingSlots: Math.floor(Math.random() * 5) + 1,
      });
    }
  }
  return slots;
}

type Step = 'cart' | 'slot' | 'info' | 'confirm';

export default function CommanderPage() {
  const { items, updateQuantity, removeItem, total, clearCart, selectedSlot, setSelectedSlot, customerInfo, setCustomerInfo } = useCart();
  const [step, setStep] = useState<Step>('cart');
  const [timeSlots] = useState<TimeSlot[]>(generateTimeSlots);
  const [formData, setFormData] = useState<CustomerInfo>({ firstName: '', lastName: '', email: '', phone: '' });
  const [orderId, setOrderId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    const newOrderId = `CMD-${Date.now().toString(36).toUpperCase()}`;
    setOrderId(newOrderId);

    try {
      const response = await fetch('/api/send-order-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items,
          customerInfo: formData,
          selectedSlot,
          total,
          orderId: newOrderId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send order notification');
      }

      setCustomerInfo(formData);
      setStep('confirm');
    } catch (error) {
      console.error('Error submitting order:', error);
      setSubmitError('Erreur lors de l\'envoi de la commande. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };


  // Empty cart
  if (items.length === 0 && step !== 'confirm') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mb-4">🛒</div>
        <h1 className="text-[22px] font-bold">Panier vide</h1>
        <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-1">Ajoutez des produits depuis le catalogue</p>
        <Link href="/catalogue" className="mt-6">
          <Button>Voir le catalogue</Button>
        </Link>
      </div>
    );
  }

  const steps = ['Panier', 'Créneau', 'Infos', 'Confirmé'];
  const stepIndex = ['cart', 'slot', 'info', 'confirm'].indexOf(step);

  return (
    <div className="pb-4">
      {/* Header */}
      <section className="px-4 pt-4 pb-2">
        <h1 className="text-[34px] font-bold tracking-tight">Commander</h1>
        <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-1">Click & Collect</p>
      </section>

      {/* Progress */}
      <section className="px-4 py-3">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold ${
                i <= stepIndex ? 'bg-[#004D3C] text-white' : 'bg-[rgba(60,60,67,0.12)] text-[rgba(60,60,67,0.6)]'
              }`}>
                {i < stepIndex ? '✓' : i + 1}
              </div>
              <span className={`ml-1.5 text-[13px] hidden sm:block ${i === stepIndex ? 'font-medium' : 'text-[rgba(60,60,67,0.6)]'}`}>{s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4">
        {/* Step 1: Cart */}
        {step === 'cart' && (
          <div>
            <div className="bg-white rounded-xl overflow-hidden">
              {items.map((item, i) => (
                <div key={item.product.id} className={`flex items-center gap-3 p-3 ${i < items.length - 1 ? 'border-b border-[rgba(60,60,67,0.12)]' : ''}`}>
                  <div className="w-14 h-14 bg-[#F2F2F7] rounded-xl flex items-center justify-center text-2xl">☕</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold truncate">{item.product.name}</h3>
                    <p className="text-[15px] text-[#004D3C] font-semibold">{item.product.price.toFixed(2)} €</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 bg-[#F2F2F7] rounded-full flex items-center justify-center text-[17px] active:bg-[rgba(60,60,67,0.12)]">−</button>
                    <span className="w-6 text-center text-[15px] font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-8 h-8 bg-[#F2F2F7] rounded-full flex items-center justify-center text-[17px] active:bg-[rgba(60,60,67,0.12)]">+</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-4 mt-4">
              <div className="flex justify-between text-[17px]">
                <span>Total</span>
                <span className="font-bold text-[#004D3C]">{total.toFixed(2)} €</span>
              </div>
            </div>

            <Button fullWidth className="mt-4" onClick={() => setStep('slot')}>
              Choisir un créneau
            </Button>
          </div>
        )}

        {/* Step 2: Time Slot */}
        {step === 'slot' && (
          <div>
            <p className="text-[15px] text-[rgba(60,60,67,0.6)] mb-3">Choisissez l&apos;heure de retrait</p>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => slot.available && setSelectedSlot(slot)}
                  disabled={!slot.available}
                  className={`py-3 rounded-xl text-center transition-all active:scale-95 ${
                    selectedSlot?.id === slot.id
                      ? 'bg-[#004D3C] text-white'
                      : slot.available
                      ? 'bg-white text-black'
                      : 'bg-[rgba(60,60,67,0.08)] text-[rgba(60,60,67,0.3)]'
                  }`}
                >
                  <span className="text-[15px] font-semibold">{slot.time}</span>
                </button>
              ))}
            </div>
            {timeSlots.length === 0 && (
              <p className="text-center py-8 text-[rgba(60,60,67,0.6)]">Plus de créneaux aujourd&apos;hui</p>
            )}
            <div className="flex gap-3 mt-6">
              <Button variant="secondary" onClick={() => setStep('cart')}>Retour</Button>
              <Button fullWidth onClick={() => setStep('info')} disabled={!selectedSlot}>Continuer</Button>
            </div>
          </div>
        )}

        {/* Step 3: Customer Info */}
        {step === 'info' && (
          <form onSubmit={handleSubmitOrder}>
            <div className="bg-white rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Input name="firstName" placeholder="Prénom" value={formData.firstName} onChange={handleFormChange} required />
                <Input name="lastName" placeholder="Nom" value={formData.lastName} onChange={handleFormChange} required />
              </div>
              <Input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleFormChange} required />
              <Input name="phone" type="tel" placeholder="Téléphone" value={formData.phone} onChange={handleFormChange} required />
            </div>

            <div className="bg-white rounded-xl p-4 mt-4">
              <div className="flex justify-between text-[15px] mb-2">
                <span className="text-[rgba(60,60,67,0.6)]">{items.length} article{items.length > 1 ? 's' : ''}</span>
                <span>{total.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-[15px]">
                <span className="text-[rgba(60,60,67,0.6)]">Créneau</span>
                <span className="font-medium">{selectedSlot?.time}</span>
              </div>
              <div className="border-t border-[rgba(60,60,67,0.12)] mt-3 pt-3 flex justify-between">
                <span className="text-[17px] font-semibold">Total</span>
                <span className="text-[17px] font-bold text-[#004D3C]">{total.toFixed(2)} €</span>
              </div>
            </div>

            {submitError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mt-4">
                <p className="text-[13px] text-red-600">{submitError}</p>
              </div>
            )}

            <div className="flex gap-3 mt-4">
              <Button type="button" variant="secondary" onClick={() => setStep('slot')}>Retour</Button>
              <Button type="submit" fullWidth disabled={isSubmitting}>{isSubmitting ? 'Envoi en cours...' : 'Valider'}</Button>
            </div>
          </form>
        )}

        {/* Step 4: Confirmation */}
        {step === 'confirm' && (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-[#34C759] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-[22px] font-bold">Commande confirmée !</h2>
            <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-1">Merci {customerInfo?.firstName}</p>

            <div className="bg-white rounded-xl p-4 mt-6 text-left">
              <div className="flex justify-between mb-2">
                <span className="text-[rgba(60,60,67,0.6)]">N° commande</span>
                <Badge variant="primary">{orderId}</Badge>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-[rgba(60,60,67,0.6)]">Retrait</span>
                <span className="font-semibold">{selectedSlot?.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgba(60,60,67,0.6)]">Total</span>
                <span className="font-bold text-[#004D3C]">{total.toFixed(2)} €</span>
              </div>
              <div className="border-t border-[rgba(60,60,67,0.12)] mt-3 pt-3 text-[13px] text-[rgba(60,60,67,0.6)]">
                📍 Cascara · 12 Rue du Café, Aix-en-Provence
              </div>
            </div>

            <p className="text-[13px] text-[rgba(60,60,67,0.6)] mt-4">
              Confirmation envoyée à {customerInfo?.email}
            </p>

            <Link href="/" className="block mt-6">
              <Button onClick={() => clearCart()}>Retour à l&apos;accueil</Button>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
