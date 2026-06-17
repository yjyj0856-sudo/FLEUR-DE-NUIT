import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, ShoppingBag, Eye, Trash2, Check, ArrowRight } from 'lucide-react';
import { Booking } from '../types';
import { collections, TIME_SLOTS } from '../data';

interface ReservationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function ReservationDrawer({ isOpen, onClose, initialService }: ReservationDrawerProps) {
  const [service, setService] = useState<string>('class');
  const [date, setDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('midnight');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [allBookings, setAllBookings] = useState<Booking[]>([]);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [viewHistory, setViewHistory] = useState<boolean>(false);

  // Initialize service based on entry point triggers
  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService, isOpen]);

  // Load existing bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('fdn_atelier_bookings');
    if (saved) {
      try {
        setAllBookings(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!date) {
      setErrorMsg('Please select a desired date.');
      return;
    }
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address for the luxury certificate.');
      return;
    }

    // Determine pricing and label based on service
    let serviceName = 'Nocturnal Atelier One-day Class';
    let price = 180;

    if (service === 'bespoke') {
      serviceName = 'Bespoke Nocturnal Arrangement Commission';
      price = 250;
    } else if (service === 'ritual') {
      serviceName = 'Midnight Ritual Consultation';
      price = 80;
    } else {
      const match = collections.find(c => c.id === service);
      if (match) {
        serviceName = `Nocturnal Masterpiece: ${match.name}`;
        price = match.price;
      }
    }

    const selectedTimeLabel = TIME_SLOTS.find(ts => ts.id === timeSlot)?.label || timeSlot;

    const newBooking: Booking = {
      id: `FDN-75001-${Math.floor(100000 + Math.random() * 900000)}`,
      serviceType: service as any,
      serviceName,
      price,
      date,
      timeSlot: selectedTimeLabel,
      clientName: name,
      clientEmail: email,
      notes: notes || 'No custom theme specified.',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updatedBookings = [newBooking, ...allBookings];
    setAllBookings(updatedBookings);
    localStorage.setItem('fdn_atelier_bookings', JSON.stringify(updatedBookings));

    setSuccessBooking(newBooking);
    // Clear the form
    setDate('');
    setName('');
    setEmail('');
    setNotes('');
  };

  const handleDeleteBooking = (id: string) => {
    const filtered = allBookings.filter(b => b.id !== id);
    setAllBookings(filtered);
    localStorage.setItem('fdn_atelier_bookings', JSON.stringify(filtered));
  };

  const getServicePrice = () => {
    if (service === 'class') return '$180';
    if (service === 'bespoke') return '$250';
    if (service === 'ritual') return '$80';
    const match = collections.find(c => c.id === service);
    return match ? `$${match.price}` : '$150';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#0c0e15]/80 backdrop-blur-md cursor-crosshair"
          />

          {/* Drawer Body - adhering strictly to direct visual boundaries: Sharp (0px), editorial spacing, gold borders */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-lg bg-[#11131a] text-[#e2e2ec] border-l border-[#999080]/30 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 border-b border-[#999080]/20 flex justify-between items-center bg-[#0c0e15]/40">
              <div>
                <span className="font-sans text-[10px] tracking-[0.3em] text-[#e5c276] uppercase block mb-1">Reservation Desk</span>
                <h3 className="font-serif text-2xl tracking-wider text-white">Atelier & Bespoke Portal</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[#d0c5b4] hover:text-[#e5c276] transition-colors border border-transparent hover:border-[#999080]/20"
                aria-label="Close portal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs for Form vs History */}
            <div className="flex border-b border-[#999080]/15 text-center text-xs tracking-widest font-sans uppercase">
              <button
                onClick={() => { setViewHistory(false); setSuccessBooking(null); }}
                className={`flex-1 py-4 font-medium transition-all ${
                  !viewHistory && !successBooking
                    ? 'text-[#e5c276] border-b-2 border-[#e5c276] bg-[#1d1f27]/30'
                    : 'text-[#d0c5b4] hover:text-white'
                }`}
              >
                Request Placement
              </button>
              <button
                onClick={() => setViewHistory(true)}
                className={`flex-1 py-4 font-medium transition-all flex items-center justify-center gap-2 ${
                  viewHistory
                    ? 'text-[#e5c276] border-b-2 border-[#e5c276] bg-[#1d1f27]/30'
                    : 'text-[#d0c5b4] hover:text-white'
                }`}
              >
                My Placements <span className="bg-[#80253b] text-white text-[10px] px-1.5 py-0.5 font-sans leading-none">{allBookings.length}</span>
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              
              {/* Placement success summary block */}
              {successBooking && !viewHistory && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 text-center py-6"
                >
                  <div className="w-16 h-16 bg-amethyst-glow border border-[#e5c276] rounded-none flex items-center justify-center mx-auto mb-4 text-[#e5c276]">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <div>
                    <span className="font-sans text-[10px] text-[#e5c276] tracking-[0.25em] uppercase block mb-1">Placement Secured</span>
                    <h4 className="font-serif text-3xl font-light text-white italic">"Welcome to the Silence"</h4>
                  </div>

                  <p className="font-serif text-[#d0c5b4] text-sm leading-relaxed max-w-sm mx-auto">
                    We have reserved your presence at Fleur de Nuit. A high-fashion physical ticket bound in dark linen has been initiated for delivery.
                  </p>

                  <div className="bg-[#0c0e15] border border-[#999080]/20 p-6 text-left space-y-4">
                    <div className="flex justify-between border-b border-[#999080]/10 pb-2 text-xs">
                      <span className="text-[#d0c5b4] uppercase tracking-wider font-sans">Confirmation ID</span>
                      <span className="font-mono text-white text-right break-all">{successBooking.id}</span>
                    </div>

                    <div className="flex justify-between border-b border-[#999080]/10 pb-2 text-xs">
                      <span className="text-[#d0c5b4] uppercase tracking-wider font-sans">Service</span>
                      <span className="text-[#e2e2ec] font-serif text-right font-medium max-w-[200px]">{successBooking.serviceName}</span>
                    </div>

                    <div className="flex justify-between border-b border-[#999080]/10 pb-2 text-xs">
                      <span className="text-[#d0c5b4] uppercase tracking-wider font-sans">Date & Session</span>
                      <span className="text-[#e2e2ec] font-sans text-right">{successBooking.date} | {successBooking.timeSlot}</span>
                    </div>

                    <div className="flex justify-between text-xs">
                      <span className="text-[#d0c5b4] uppercase tracking-wider font-sans">Bespoke Price</span>
                      <span className="text-[#e5c276] font-sans font-medium">${successBooking.price}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSuccessBooking(null)}
                    className="btn-primary w-full tracking-[0.2em] uppercase font-sans py-3"
                  >
                    Initiate Another Request
                  </button>
                </motion.div>
              )}

              {/* Booking History list */}
              {viewHistory && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <p className="font-serif italic text-[#d0c5b4] text-center text-sm">
                    "Your schedule of stillness and custom arrangements with our curators."
                  </p>

                  {allBookings.length === 0 ? (
                    <div className="text-center py-16 border border-[#999080]/15 space-y-4">
                      <p className="font-serif italic text-[#d0c5b4]/60">No pending placements exist in your dossier.</p>
                      <button
                        onClick={() => setViewHistory(false)}
                        className="btn-secondary text-[11px]"
                      >
                        Book Your First Presence
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {allBookings.map((b) => (
                        <div
                          key={b.id}
                          className="border border-[#999080]/20 bg-[#191b23] p-6 space-y-4 relative overflow-hidden transition-all hover:border-[#e5c276]/40"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-mono text-[10px] text-[#e5c276]">{b.id}</span>
                              <h4 className="font-serif text-lg text-white font-medium mt-1 leading-snug">{b.serviceName}</h4>
                              <p className="text-[11px] text-[#d0c5b4]/80 font-sans mt-1">Booked on {b.createdAt}</p>
                            </div>
                            <button
                              onClick={() => handleDeleteBooking(b.id)}
                              className="text-[#d0c5b4]/50 hover:text-red-400 p-1 transition-colors"
                              title="Cancel Placement"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#999080]/10 text-xs text-[#d0c5b4]">
                            <div>
                              <span className="font-sans text-[10px] uppercase block tracking-wider text-neutral-400 mb-0.5">Scheduled Session</span>
                              <p className="text-[#e2e2ec] font-serif">{b.date}</p>
                              <p className="text-[11px] text-[#e5c276]">{b.timeSlot}</p>
                            </div>
                            <div>
                              <span className="font-sans text-[10px] uppercase block tracking-wider text-neutral-400 mb-0.5">Curator Details</span>
                              <p className="text-[#e2e2ec] font-sans font-medium truncate">{b.clientName}</p>
                              <p className="text-[11px] truncate">{b.clientEmail}</p>
                            </div>
                          </div>

                          <div className="text-xs pt-2 border-t border-[#999080]/10">
                            <span className="font-sans text-[10px] uppercase block tracking-wider text-neutral-400 mb-1">Commission Notes</span>
                            <p className="italic text-[#d0c5b4] line-clamp-2">{b.notes}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Core Reservation Form */}
              {!successBooking && !viewHistory && (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  {errorMsg && (
                    <div className="p-4 bg-[#80253b]/20 text-[#ffb2bc] text-xs font-sans tracking-wide uppercase border-l-2 border-[#ffb2bc]">
                      {errorMsg}
                    </div>
                  )}

                  {/* Service Curators Selector */}
                  <div className="space-y-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d0c5b4] block">Select Ephemeral Service</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[#191b23] border border-[#999080]/30 p-3.5 font-serif text-[#e2e2ec] focus:outline-none focus:border-[#e5c276] cursor-pointer text-sm"
                    >
                      <option value="class">Nocturnal Atelier One-day Class — $180</option>
                      <option value="bespoke">Bespoke Floral Commission Arrangement — $250</option>
                      <option value="ritual">Midnight Ceremonial Consultation — $80</option>
                      <option value="minuit">Minuit Arrangement (Dark Lily) — $120</option>
                      <option value="velours">Velours Arrangement (Red Velvet Rose) — $150</option>
                      <option value="etoile">Étoile Arrangement (White Jasmine) — $110</option>
                    </select>
                  </div>

                  {/* Session Date */}
                  <div className="space-y-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d0c5b4] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#e5c276]" />
                      Select Desired Placing Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#191b23] border border-[#999080]/30 p-3.5 font-sans text-sm text-[#e2e2ec] focus:outline-none focus:border-[#e5c276]"
                    />
                  </div>

                  {/* Twilight Time Slot */}
                  <div className="space-y-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d0c5b4] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#e5c276]" />
                      Twilight Session Slot
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setTimeSlot(slot.id)}
                          className={`p-3 text-left border text-xs tracking-wider font-sans transition-all flex justify-between items-center ${
                            timeSlot === slot.id
                              ? 'border-[#e5c276] bg-[#80253b]/10 text-white'
                              : 'border-[#999080]/20 hover:border-[#999080]/40 text-[#d0c5b4]'
                          }`}
                        >
                          <span>{slot.label}</span>
                          {timeSlot === slot.id && <div className="w-2 h-2 bg-[#e5c276]" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Client Full Name */}
                  <div className="space-y-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d0c5b4] block">Recipient Curator Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Christian Dior"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#191b23] border border-[#999080]/30 p-3.5 font-serif placeholder-stone-600 text-sm focus:outline-none focus:border-[#e5c276]"
                    />
                  </div>

                  {/* Client Email for certificate / receipt */}
                  <div className="space-y-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d0c5b4] block">Email Address (Luxury Dispatch)</label>
                    <input
                      type="email"
                      placeholder="curator@fleurdenuit.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#191b23] border border-[#999080]/30 p-3.5 font-sans placeholder-stone-600 text-sm focus:outline-none focus:border-[#e5c276]"
                    />
                  </div>

                  {/* Custom aesthetic desires / Notes */}
                  <div className="space-y-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#d0c5b4] block">Aesthetic Desires (Optional)</label>
                    <textarea
                      rows={4}
                      placeholder="Specify your mood, particular shadows, scents, or emotional themes (e.g. dramatic obsidian shadows with heavy scarlet velvet tones)..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#191b23] border border-[#999080]/30 p-3.5 font-serif placeholder-stone-600 text-sm focus:outline-none focus:border-[#e5c276] resize-none"
                    />
                  </div>

                  {/* Submit Call-to-Action */}
                  <div className="pt-4 border-t border-[#999080]/10 flex justify-between items-center">
                    <div>
                      <span className="font-sans text-[9px] uppercase tracking-wider text-stone-500 block">Total Honorarium</span>
                      <span className="font-serif text-2xl font-light text-[#e5c276]">{getServicePrice()}</span>
                    </div>
                    <button
                      type="submit"
                      className="btn-primary flex items-center justify-center gap-2 group/btn"
                    >
                      Request Presence
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Footer dispatch information */}
            <div className="p-4 bg-[#0c0e15] border-t border-[#999080]/20 text-center text-[9px] tracking-widest text-[#d0c5b4]/50 font-sans uppercase">
              DELIVERED COLD BY HAND • PARIS • TOKYO • NEW YORK
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
