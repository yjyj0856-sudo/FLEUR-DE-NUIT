import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Sparkles, Calendar, Clock, ShoppingBag, Eye, LogIn, ChevronDown, Check, Info, Compass, Menu, X, ArrowRight } from 'lucide-react';
import { collections, atelierClass, ritualSteps, footerLinks } from './data';
import ReservationDrawer from './components/ReservationDrawer';

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('class');
  const [scrolled, setScrolled] = useState(false);
  const [seoulTime, setSeoulTime] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  // Scroll handler for navigation bar transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Seoul Time to anchor the luxury atmosphere
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setSeoulTime(new Date().toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Show interactive quick-notification on load to greet user
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveNotification("Twilight Session slots are now open. Speak to our curator today.");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const openReservation = (serviceId: string) => {
    setSelectedService(serviceId);
    setReservationOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen text-[#e2e2ec] relative select-none selection:bg-[#80253b] selection:text-white flex flex-col font-serif">
      
      {/* Top Notification Toast */}
      {activeNotification && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 w-11/12 max-w-md bg-[#191b23] border border-[#e5c276]/30 p-4 shadow-2xl flex items-start gap-3"
        >
          <div className="p-1 px-2 border border-[#e5c276]/30 text-[9px] text-[#e5c276] tracking-[0.2em] font-sans">DISPATCH</div>
          <p className="text-xs font-sans text-stone-300 flex-1 leading-snug">{activeNotification}</p>
          <button 
            onClick={() => setActiveNotification(null)}
            className="text-stone-500 hover:text-white transition-colors p-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Navigation - Glassmorphism, Floating dynamic blur */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-[#0c0e15]/90 backdrop-blur-xl border-[#999080]/15 py-4 shadow-lg' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center relative">
          
          {/* Left: Navigation items */}
          <div className="hidden md:flex gap-8 items-center">
            <a href="#collections" className="nav-link font-sans text-xs tracking-[0.2em] text-[#d0c5b4] hover:text-[#e5c276] transition-colors">
              Collections
            </a>
            <a href="#class" className="nav-link font-sans text-xs tracking-[0.2em] text-[#d0c5b4] hover:text-[#e5c276] transition-colors">
              One-Day Class
            </a>
            <a href="#visit" className="nav-link font-sans text-xs tracking-[0.2em] text-[#d0c5b4] hover:text-[#e5c276] transition-colors">
              Visit Us
            </a>
            <button 
              onClick={() => openReservation('class')} 
              className="nav-link font-sans text-xs tracking-[0.2em] text-[#d0c5b4] hover:text-[#e5c276] transition-colors text-left"
            >
              Reservation
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-[#e2e2ec] hover:text-[#e5c276] transition-colors"
            aria-label="Open directory"
          >
            <Menu className="w-5 h-5" />
          </button>



          {/* Right: Boutique action and live Seoul timezone status */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex flex-col items-end text-[9px] text-[#d0c5b4]/60 font-sans tracking-widest gap-0.5">
              <span>STUDIO ATELIER TIME</span>
              <span className="text-[#e2e2ec] font-mono">{seoulTime || '18:00:15'} (KST)</span>
            </div>
            
            <button 
              onClick={() => openReservation('bespoke')}
              className="btn-secondary text-[10px] tracking-[0.2em] py-1 text-white border-b-2 hover:text-[#ffb2bc]"
            >
              Boutique
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#0c0e15]/95 backdrop-blur-md"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed top-0 left-0 bottom-0 z-50 w-4/5 max-w-sm bg-[#11131a] p-10 flex flex-col justify-between border-r border-[#999080]/20"
            >
              <div className="space-y-12">
                <div className="flex justify-between items-center">
                  <div className="font-serif text-lg tracking-widest text-[#e2e2ec]">FLEUR DE NUIT</div>
                  <button onClick={() => setMobileMenuOpen(false)}>
                    <X className="w-5 h-5 text-stone-400" />
                  </button>
                </div>

                <div className="flex flex-col gap-6 text-sm tracking-widest font-sans uppercase">
                  <a 
                    href="#collections" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#d0c5b4] hover:text-[#e5c276]"
                  >
                    The Nocturnal Collections
                  </a>
                  <a 
                    href="#class" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#d0c5b4] hover:text-[#e5c276]"
                  >
                    One-Day Class
                  </a>
                  <a 
                    href="#visit" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#d0c5b4] hover:text-[#e5c276]"
                  >
                    Visit Us
                  </a>
                  <button 
                    onClick={() => openReservation('class')}
                    className="text-[#d0c5b4] hover:text-[#e5c276] text-left"
                  >
                    Atelier Placement
                  </button>
                  <button 
                    onClick={() => openReservation('bespoke')}
                    className="text-[#d0c5b4] hover:text-[#e5c276] text-left"
                  >
                    Bespoke Commission
                  </button>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#999080]/15 pt-8">
                <span className="text-[10px] tracking-[0.2em] font-sans uppercase text-stone-500 block">Studio Paris</span>
                <p className="text-xs text-stone-400 font-sans">14 Rue de la Nuit, 75001 Paris, France</p>
                <p className="text-xs text-stone-500 font-mono">Tuesday - Saturday | 18:00 - 02:00</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section - Luxurious single picture backdropped landing */}
      <section className="relative min-h-[95vh] md:min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
        {/* Background photo of elegant glowing flower */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Single night blooming flower glowing in absolute dark shadows" 
            className="w-full h-full object-cover object-center scale-[1.03] opacity-80" 
            src="https://cdn.midjourney.com/07d8acc4-66d7-4cf3-8846-ce50babbf7c2/0_0.png"
            referrerPolicy="no-referrer"
          />
          {/* Gradient masking out bounds for readable high-contrast rendering */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e15] via-[#0c0e15]/20 to-[#0c0e15]/80" />
        </div>

        {/* Delicate Backlighting center glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[700px] h-[300px] md:h-[700px] rounded-full bg-[#80253b]/15 opacity-30 blur-[100px] pointer-events-none z-10" />

        {/* Hero Copy */}
        <div className="relative z-20 text-center px-6 flex flex-col items-center max-w-4xl mx-auto space-y-4 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="space-y-2 md:space-y-4"
          >
            <h1 className="font-serif font-light text-5xl md:text-[91px] md:leading-[120px] text-white tracking-[0.14em] uppercase select-text">
              Fleur de Nuit
            </h1>
            <p className="font-sans text-[10px] md:text-xs text-[#d0c5b4] uppercase tracking-[0.35em] max-w-lg mx-auto leading-relaxed">
              Beauty revealed only when the lights go off
            </p>
            <p className="font-sans text-xs md:text-sm text-white/90 tracking-[0.18em] max-w-lg mx-auto mt-1.5 md:mt-2.5 select-text">
              밤에 피는 꽃 · 예약제 플로리스트
            </p>
            <p className="font-serif text-[11px] md:text-xs text-[#d0c5b4]/80 tracking-[0.25em] max-w-lg mx-auto mt-1 md:mt-1.5 select-text">
              플뢰르 드 뉘
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="pt-24 md:pt-36"
          >
            <a 
              href="#philosophy" 
              className="text-[#e2e2ec] hover:text-[#e5c276] transition-opacity flex flex-col items-center gap-2 group cursor-pointer"
            >
              <span className="font-sans text-[9px] uppercase tracking-[0.3em] font-medium text-stone-400 group-hover:text-[#e5c276] transition-colors">DISCOVER</span>
              <ChevronDown className="w-4 h-4 text-[#e5c276] animate-bounce" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Block of static text */}
      <section id="philosophy" className="py-24 md:py-36 px-6 md:px-12 bg-[#0c0e15] relative scroll-mt-20">
        <div className="max-w-4xl mx-auto text-center relative z-11">
          <p className="font-serif text-2xl md:text-4xl text-[#e2e2ec] italic font-light leading-relaxed select-text">
            "We do not arrange flowers; we curate nocturnal stillness. Each stem is a fleeting masterpiece, drawn from the shadows, meant to be experienced rather than merely observed."
          </p>
          <p className="font-serif text-[#d0c5b4]/85 text-[15px] md:text-xl font-light leading-relaxed mt-6 tracking-wide select-text whitespace-pre-line">
            "우리는 꽃을 꽂지 않습니다. 밤의 고요를 큐레이션합니다.{"\n"}한 줄기 한 줄기가 어둠에서 길어 올린 찰나의 작품이며,{"\n"}그저 바라보는 것이 아니라 경험하는 것입니다."
          </p>
          <div className="w-12 h-px bg-[#e5c276]/50 mx-auto mt-12" />
        </div>
      </section>

      {/* Ephemeral collections grid layout */}
      <section id="collections" className="py-24 md:py-36 px-6 md:px-12 bg-[#0c0e15] relative overflow-hidden scroll-mt-20">
        
        {/* Soft violet radial light anchor */}
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#80253b]/5 opacity-20 blur-[130px] pointer-events-none" />

        <div className="max-w-[1240px] mx-auto relative z-10 space-y-16">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#999080]/20 pb-8">
            <div>
              <h2 className="font-serif text-3xl md:text-5xl text-[#e2e2ec] font-light">The Nocturnal Collections</h2>
              <p className="font-sans text-xs tracking-widest text-[#d0c5b4] uppercase mt-2">Ephemeral Masterpieces</p>
            </div>
            <button 
              onClick={() => openReservation('bespoke')}
              className="btn-secondary whitespace-nowrap"
            >
              View All Collections
            </button>
          </div>

          {/* Asymmetric layout gallery block modified to be symmetric for identical image sizing */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Column 1: Minuit */}
            <div className="md:col-span-4 flex flex-col group justify-between h-full">
              <div 
                onClick={() => openReservation('minuit')}
                className="relative aspect-[3/4] overflow-hidden border border-[#999080]/30 bg-[#191b23] mb-6 shadow-2xl cursor-pointer"
              >
                {/* Subtle backlighting glow in the card */}
                <div className="absolute inset-0 bg-radial-gradient from-[#80253b]/10 via-transparent to-transparent opacity-40 z-10 pointer-events-none" />
                <img 
                  alt="Elegant cream and burgundy rose bouquet in a textured black and gold ceramic vase"
                  className="w-full h-full object-cover moody-img group-hover:scale-105 duration-[1.2s]"
                  src={collections[0].image}
                  referrerPolicy="no-referrer"
                />
                
                {/* Custom layout overlay tags */}
                <div className="absolute top-4 left-4 p-1.5 px-3 border border-[#e5c276]/30 text-[9px] text-[#e5c276] tracking-[0.2em] font-sans uppercase bg-[#0c0e15]/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {collections[0].colorNote}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-baseline font-serif">
                  <h3 className="text-xl md:text-2xl text-[#e2e2ec] font-light group-hover:text-[#e5c276] transition-colors">{collections[0].name}</h3>
                  <span className="font-sans text-xs tracking-[0.1em] text-[#e5c276]">${collections[0].price}</span>
                </div>
                <p className="font-serif text-[#d0c5b4] text-sm italic font-light">{collections[0].description}</p>
                <p className="font-serif text-[#999080]/80 text-[11px] font-light mt-0.5 select-text">금빛 화병에 어우러진 버건디와 크림색 장미</p>
                <button 
                  onClick={() => openReservation('minuit')}
                  className="font-sans text-[10px] uppercase tracking-widest text-stone-500 hover:text-[#e5c276] transition-colors pt-3 flex items-center gap-1"
                >
                  Acquire Placement <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Column 2: Velours - highlighted center element */}
            <div className="md:col-span-4 flex flex-col group justify-between h-full">
              <div 
                onClick={() => openReservation('velours')}
                className="relative aspect-[3/4] overflow-hidden border border-[#999080]/30 bg-[#1d1f27] mb-6 shadow-2xl cursor-pointer"
              >
                <div className="absolute inset-0 bg-radial-gradient from-[#80253b]/20 via-transparent to-transparent opacity-55 z-10 pointer-events-none" />
                <img 
                  alt="Dramatic luxury bordeaux red velvet rose bouquet against pitch-black background"
                  className="w-full h-full object-cover moody-img group-hover:scale-105 duration-[1.2s]"
                  src={collections[1].image}
                  referrerPolicy="no-referrer"
                />
                
                {/* Highlights tag */}
                <span className="absolute bottom-4 right-4 text-[8px] font-sans tracking-[0.3em] uppercase bg-[#80253b] text-white p-1.5 px-3">
                  Seasonal Masterpiece
                </span>
                
                <div className="absolute top-4 left-4 p-1.5 px-3 border border-[#e5c276]/30 text-[9px] text-[#e5c276] tracking-[0.2em] font-sans uppercase bg-[#0c0e15]/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {collections[1].colorNote}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-baseline font-serif">
                  <h3 className="text-2xl md:text-3xl text-white font-light group-hover:text-[#e5c276] transition-colors">{collections[1].name}</h3>
                  <span className="font-sans text-sm tracking-[0.1em] text-[#e5c276]">${collections[1].price}</span>
                </div>
                <p className="font-serif text-[#d0c5b4] text-base italic font-light">{collections[1].description}</p>
                <p className="font-serif text-[#999080]/80 text-[11px] font-light mt-0.5 select-text">실크로 묶은 짙은 벨벳 크림슨 장미</p>
                <button 
                  onClick={() => openReservation('velours')}
                  className="font-sans text-[10px] uppercase tracking-widest text-[#e5c276] hover:text-white transition-colors pt-3 flex items-center gap-1"
                >
                  Acquire Placement <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Column 3: Étoile */}
            <div className="md:col-span-4 flex flex-col group justify-between h-full">
              <div 
                onClick={() => openReservation('etoile')}
                className="relative aspect-[3/4] overflow-hidden border border-[#999080]/30 bg-[#191b23] mb-6 shadow-2xl cursor-pointer"
              >
                <div className="absolute inset-0 bg-radial-gradient from-[#80253b]/10 via-transparent to-transparent opacity-40 z-10 pointer-events-none" />
                <img 
                  alt="Dreamy cloud-white roses and ethereal starry baby's breath bouquet"
                  className="w-full h-full object-cover moody-img group-hover:scale-105 duration-[1.2s]"
                  src={collections[2].image}
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute top-4 left-4 p-1.5 px-3 border border-[#e5c276]/30 text-[9px] text-[#e5c276] tracking-[0.2em] font-sans uppercase bg-[#0c0e15]/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {collections[2].colorNote}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-baseline font-serif">
                  <h3 className="text-xl md:text-2xl text-[#e2e2ec] font-light group-hover:text-[#e5c276] transition-colors">{collections[2].name}</h3>
                  <span className="font-sans text-xs tracking-[0.1em] text-[#e5c276]">${collections[2].price}</span>
                </div>
                <p className="font-serif text-[#d0c5b4] text-sm italic font-light">{collections[2].description}</p>
                <p className="font-serif text-[#999080]/80 text-[11px] font-light mt-0.5 select-text">하얀 장미와 아스라한 안개꽃</p>
                <button 
                  onClick={() => openReservation('etoile')}
                  className="font-sans text-[10px] uppercase tracking-widest text-stone-500 hover:text-[#e5c276] transition-colors pt-3 flex items-center gap-1"
                >
                  Acquire Placement <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* One-Day Class section & Ritual */}
      <section id="class" className="py-24 md:py-36 px-6 md:px-12 bg-[#0c0e15] border-y border-[#999080]/15 scroll-mt-20">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left: Class editorial details */}
            <div className="space-y-8">
              <div>
                <span className="font-sans text-xs text-[#e5c276] uppercase tracking-[0.25em] block mb-3 font-semibold">ATELIER DIARIES</span>
                <h2 className="font-serif text-3xl md:text-5xl text-[#e2e2ec] font-light">{atelierClass.name}</h2>
                <div className="font-serif text-xs text-[#999080] tracking-wider block mt-2 select-text font-medium">야간 아틀리에 원데이 클래스</div>
              </div>

              <div className="space-y-4">
                <p className="font-serif text-lg md:text-xl text-[#d0c5b4] leading-relaxed font-light">
                  {atelierClass.description}
                </p>
                <p className="font-serif text-sm text-[#999080]/85 leading-relaxed font-light md:text-base select-text">
                  단 하나의 조명만 남긴 고요한 작업실에서,<br />빛과 그림자가 만드는 꽃의 또 다른 얼굴을 마주하는 시간.
                </p>
              </div>

              {/* Unique attributes with sharp gold details */}
              <div className="border-l border-[#e5c276]/30 pl-6 space-y-4 font-sans">
                <div className="flex flex-col">
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider mb-0.5">Twilight Schedule</span>
                  <span className="text-sm text-[#e2e2ec] font-serif">{atelierClass.duration}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider mb-0.5">Atmosphere Limit</span>
                  <span className="text-sm text-[#e2e2ec] font-serif">{atelierClass.capacity}</span>
                </div>
              </div>

              <button 
                onClick={() => openReservation('class')}
                className="btn-primary"
              >
                Reserve a Seat
              </button>
            </div>

            {/* Right: Immersive ritual steps component */}
            <div className="relative p-8 md:p-12 bg-[#11131a] border border-[#999080]/20 max-w-xl mx-auto w-full">
              {/* Corner accent vectors to feel prestigious */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#e5c276]/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#e5c276]/40" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#e5c276]/40" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#e5c276]/40" />

              <h3 className="font-serif text-2xl text-white font-light tracking-wide mb-10 text-center uppercase">
                The Ritual of Silence
              </h3>

              <div className="space-y-10">
                {ritualSteps.map((step) => (
                  <div key={step.number} className="flex gap-6 items-start group">
                    <span className="font-serif text-3xl md:text-4xl text-[#e5c276]/30 font-light leading-none group-hover:text-[#e5c276] transition-colors">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-sans text-xs text-white uppercase tracking-widest font-semibold">{step.title}</h4>
                      <p className="font-serif text-[#d0c5b4] text-sm font-light leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Reservation & Client Whispers Area (Section 6) */}
      <section className="py-24 md:py-36 px-6 md:px-12 relative bg-[#090a0f] border-b border-[#999080]/15 overflow-hidden">
        {/* Soft atmospheric gradient backlight */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#80253b]/4 opacity-30 blur-[130px] pointer-events-none" />
        
        <div className="max-w-[1240px] mx-auto relative z-10 space-y-20">
          
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="font-sans text-xs text-[#e5c276] uppercase tracking-[0.25em] block font-semibold">CLIENT TESTIMONIALS</span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#e2e2ec] font-light">Nocturnal Whispers</h2>
            <div className="font-serif text-xs text-[#999080] tracking-wider block mt-2 select-text font-medium">아틀리에를 경험한 이들의 고요한 기록</div>
            <div className="w-12 h-px bg-[#e5c276]/30 mx-auto mt-6" />
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <div className="relative p-8 md:p-10 bg-[#11131a]/80 border border-[#999080]/15 hover:border-[#e5c276]/30 transition-all duration-500 rounded-sm flex flex-col justify-between space-y-6 group">
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              
              <div className="space-y-4">
                {/* 5 Diamond Rating */}
                <div className="flex gap-1.5 text-[#e5c276]/80 text-[10px]">
                  <span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span>
                </div>
                <div className="space-y-3">
                  <p className="font-serif text-[#e2e2ec] text-[15px] italic font-light leading-relaxed select-text">
                    "I kept the Minuit arrangement in my candlelit drawing room. In the dark, the rich contrast of burgundy and pale cream felt almost theatrical, breathing life into the room."
                  </p>
                  <p className="font-serif text-[#999080]/85 text-[12px] font-light leading-relaxed select-text">
                    "촛불만 켜둔 대접견실에 Minuit 어레인지먼트를 두었습니다. 어둠 속에서 버건디와 창백한 크림색의 선명한 대비가 마치 한 편의 연극처럼 공간에 고요한 품격을 더해 주었습니다."
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-[#999080]/10 flex flex-col">
                <span className="font-serif text-sm text-stone-200">Elena Rostova</span>
                <span className="font-sans text-[9px] text-[#e5c276] uppercase tracking-widest mt-0.5">Minuit Collector</span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="relative p-8 md:p-10 bg-[#11131a]/80 border border-[#999080]/15 hover:border-[#e5c276]/30 transition-all duration-500 rounded-sm flex flex-col justify-between space-y-6 group">
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              
              <div className="space-y-4">
                {/* 5 Diamond Rating */}
                <div className="flex gap-1.5 text-[#e5c276]/80 text-[10px]">
                  <span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span>
                </div>
                <div className="space-y-3">
                  <p className="font-serif text-[#e2e2ec] text-[15px] italic font-light leading-relaxed select-text">
                    "The One-Day Class is less about floristry and more about learning to observe silence. Creating in the dim spotlight was an experience of pure mindfulness."
                  </p>
                  <p className="font-serif text-[#999080]/85 text-[12px] font-light leading-relaxed select-text">
                    "원데이 클래스는 단순히 꽃을 꽂는 법을 넘어, 고요의 윤곽을 관찰하는 법을 배우는 수업이었습니다. 단 하나의 핀 조명 아래서 손끝의 화형에 집중하는 시간은 온전한 명상이었습니다."
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-[#999080]/10 flex flex-col">
                <span className="font-serif text-sm text-stone-200">강민우 (Min-woo Kang)</span>
                <span className="font-sans text-[9px] text-[#e5c276] uppercase tracking-widest mt-0.5">Atelier Alumnus</span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="relative p-8 md:p-10 bg-[#11131a]/80 border border-[#999080]/15 hover:border-[#e5c276]/30 transition-all duration-500 rounded-sm flex flex-col justify-between space-y-6 group">
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#e5c276]/20 group-hover:border-[#e5c276]/60 transition-colors duration-500" />
              
              <div className="space-y-4">
                {/* 5 Diamond Rating */}
                <div className="flex gap-1.5 text-[#e5c276]/80 text-[10px]">
                  <span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span>
                </div>
                <div className="space-y-3">
                  <p className="font-serif text-[#e2e2ec] text-[15px] italic font-light leading-relaxed select-text">
                    "The delivery of my Velours arrangement at dusk felt like receiving a sacred manuscript. Fleur de Nuit understands the luxury of secrecy."
                  </p>
                  <p className="font-serif text-[#999080]/85 text-[12px] font-light leading-relaxed select-text">
                    "황혼이 깃들 무렵 배달된 Velours 상자는 마치 귀중한 비밀 필사본을 건네받는 느낌이었습니다. 플뢰르 드 누이는 '비밀'이라는 가장 위대하고 관능적인 럭셔리를 이해하고 있습니다."
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-[#999080]/10 flex flex-col">
                <span className="font-serif text-sm text-stone-200">Geneviève Dubois</span>
                <span className="font-sans text-[9px] text-[#e5c276] uppercase tracking-widest mt-0.5">Bespoke Client</span>
              </div>
            </div>

          </div>

          {/* Luxury CTA Integrated Below Testimonials */}
          <div className="pt-16 pb-6 text-center max-w-2xl mx-auto space-y-6 md:space-y-8 border-t border-[#999080]/15">
            <h3 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide select-text">
              Embrace the Night
            </h3>
            <p className="font-serif text-base md:text-lg text-[#d0c5b4] font-light max-w-xl mx-auto">
              Commission a bespoke night-blooming composition from our master curators or secure your placement in our private twilight atelier session.
            </p>
            <p className="font-serif text-sm text-[#999080]/85 leading-relaxed font-light select-text max-w-xl mx-auto">
              당신만을 위한 맞춤 꽃다발을 의뢰하거나,<br />저녁 클래스 자리를 예약해 보세요.
            </p>
            <div className="pt-4">
              <button 
                onClick={() => openReservation('bespoke')}
                className="btn-primary py-4 px-12 text-xs"
              >
                Begin Reservation / 예약 신청하기
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Visit Us Section */}
      <section id="visit" className="py-24 md:py-36 px-6 md:px-12 bg-[#0c0e15] border-b border-[#999080]/15 relative scroll-mt-20">
        {/* Soft gold backdrop glow */}
        <div className="absolute bottom-1/3 left-0 w-[450px] h-[450px] rounded-full bg-[#e5c276]/3 opacity-5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-[1240px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left Column: Direct and luxurious location details */}
            <div className="space-y-8">
              <div>
                <span className="font-sans text-xs text-[#e5c276] uppercase tracking-[0.25em] block mb-3 font-semibold">THE ATELIER LOCATION</span>
                <h2 className="font-serif text-3xl md:text-5xl text-[#e2e2ec] font-light">Visit Us</h2>
                <div className="font-serif text-xs text-[#999080] tracking-wider block mt-2 select-text font-medium">플뢰르 드 누이 서울 아틀리에</div>
              </div>

              <div className="space-y-4">
                <p className="font-serif text-lg md:text-xl text-[#d0c5b4] leading-relaxed font-light">
                  A dim-lit sanctuary hidden near Seocho Station. We welcome those seeking botanical poetry sculpted in dramatic shadow.
                </p>
                <p className="font-serif text-sm text-[#999080]/85 leading-relaxed font-light md:text-base select-text">
                  서초역 1번 출구 인근의 고요한 골목 속, 은은하게 빛나는 암전 아틀리에입니다. 
                  빛과 어둠의 깊은 찰나를 다루는 이곳은 사전에 조율된 예약 고객만을 위한 프라이빗 비밀 공간으로 운영됩니다.
                </p>
              </div>

              {/* Unique contact block */}
              <div className="border-l border-[#e5c276]/30 pl-6 space-y-4 font-sans text-xs tracking-wider">
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-500 uppercase tracking-widest block font-medium">Address / 주소</span>
                  <p className="text-white font-serif text-sm select-text">Seocho-daero, Seocho-gu, Seoul, Korea</p>
                  <p className="text-[#999080] text-[11px] select-text">서울특별시 서초구 서초대로 (서초역 도보 3분)</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-500 uppercase tracking-widest block font-medium">Operational Hours / 운영 시간</span>
                  <p className="text-white font-serif text-sm">Tuesday - Sunday | 18:00 - 02:00 (KST)</p>
                  <p className="text-[#999080] text-[11px]">화요일 - 일요일 | 18:00 - 익일 02:00 (월요일 정기 휴무)</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-500 uppercase tracking-widest block font-medium">Direct Concierge / 문의</span>
                  <p className="text-[#e5c276] font-serif text-sm select-text">seoul@fleurdenuit.com</p>
                </div>
              </div>
            </div>

            {/* Right Column: Google Maps embedded beautifully */}
            <div className="relative p-2 bg-[#11131a] border border-[#999080]/20 max-w-2xl mx-auto w-full group rounded-sm shadow-2xl">
              {/* Corner accent vectors */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#e5c276]/40" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#e5c276]/40" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#e5c276]/40" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#e5c276]/40" />

              <div className="relative w-full overflow-hidden block h-[380px] bg-[#0c0e15]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.6814048611855!2d127.00511571196044!3d37.491843971941556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca172a72e5471%3A0xec277bb43b869596!2z7ISc7LSI7Jet!5e0!3m2!1sko!2skr!4v1781701443844!5m2!1sko!2skr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale invert opacity-75 hover:grayscale-0 hover:invert-0 transition-all duration-[800ms] ease-in-out"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Footer - Luxury architecture layout */}
      <footer className="w-full py-20 bg-[#0c0e15] border-t border-[#999080]/15 relative z-10">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 flex flex-col items-center gap-12 text-center">
          
          <div className="flex flex-col items-center gap-2 select-text">
            <div className="font-serif text-3xl text-white tracking-[0.2em] uppercase">FLEUR DE NUIT</div>
            <span className="text-[10px] tracking-[0.4em] font-sans text-[#e5c276] uppercase">Luxury Botanical Art</span>
          </div>

          {/* Nav list anchors */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 pb-4 border-b border-[#999080]/10 w-full max-w-lg">
            {footerLinks.map((item) => (
              <a 
                key={item.label} 
                href={item.link} 
                className="font-sans text-[11px] tracking-widest text-[#d0c5b4] hover:text-[#e5c276] transition-colors uppercase"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact Details */}
          <div className="space-y-2 text-[#d0c5b4]/80 font-sans text-xs tracking-wider select-text">
            <p>Seocho-daero, Seocho-gu, Seoul, Korea</p>
            <p className="text-[#999080] text-[11px]">서울특별시 서초구 서초대로 (서초역 도보 3분)</p>
            <p className="mt-2">Tuesday - Sunday | 18:00 - 02:00 (KST)</p>
            <p className="text-[#e5c276] mt-4 font-serif italic text-sm">seoul@fleurdenuit.com</p>
          </div>

          {/* Trademark details */}
          <div className="text-[9px] tracking-[0.25em] text-stone-600 font-sans uppercase">
            © 2026 FLEUR DE NUIT • ALL RIGHTS RESERVED • CRAFTED WITH NOCTURNAL DEVOTION
          </div>
        </div>
      </footer>

      {/* Fully Functional Drawer Booking integration */}
      <ReservationDrawer 
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}
