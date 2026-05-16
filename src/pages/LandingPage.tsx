import { motion, AnimatePresence } from "motion/react";
import { Coffee, ShieldCheck, Sparkles, User, Menu, X, ArrowLeft, ChevronLeft, LogIn, Mail, Lock, Phone, ArrowLeftCircle, Star } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    setIsAuthModalOpen(false);
    navigate("/user");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-20 flex items-center justify-between px-8 lg:px-16 shrink-0 transition-all duration-300">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/25">
            <Coffee size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-800">کافه <span className="text-primary italic">هایک</span></span>
        </div>

        <div className="hidden md:flex items-center gap-10 font-bold text-slate-600">
          <a href="#" className="hover:text-primary transition-all relative group">
            خانه
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full font-black uppercase text-xs"></span>
          </a>
          <a href="#services" className="hover:text-primary transition-all relative group">
            خدمات
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a href="#menu" className="hover:text-primary transition-all relative group">
            منو هوشمند
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a href="#loyalty" className="hover:text-primary transition-all relative group">
            باشگاه مشتریان
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
        </div>

        <div className="flex items-center gap-5">
          <button 
            onClick={() => {
              setAuthMode("login");
              setIsAuthModalOpen(true);
            }}
            className="hidden md:flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-xl shadow-lg shadow-secondary/25 hover:shadow-secondary/40 hover:-translate-y-0.5 transition-all active:scale-95 font-bold"
          >
            <User size={18} />
            <span>ورود به پنل</span>
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-8 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-black text-slate-800">
              <a href="#" onClick={() => setIsMenuOpen(false)}>خانه</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)}>خدمات</a>
              <a href="#menu" onClick={() => setIsMenuOpen(false)}>منو پیشرفته</a>
              <a href="#loyalty" onClick={() => setIsMenuOpen(false)}>باشگاه مشتریان</a>
              <hr className="border-slate-100" />
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="w-full py-5 bg-primary text-white rounded-2xl flex items-center justify-center gap-3"
              >
                <User /> ورود / ثبت‌نام
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-40 pb-28 px-8 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex gap-2 mb-6">
              <span className="px-4 py-1 bg-indigo-100 text-indigo-700 text-xs font-black rounded-full uppercase tracking-wider">PREMIUM COFFEE</span>
              <span className="px-4 py-1 bg-orange-100 text-orange-700 text-xs font-black rounded-full uppercase tracking-wider">SMART LOYALTY</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-black mb-8 leading-[1.1] text-slate-900">
              تجربه‌ای <span className="text-transparent bg-clip-text gradient-primary">هوشمند</span> <br/> از طعم قهوه
            </h1>
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl font-medium">
              کافه هایک تلفیقی از سنت و تکنولوژی است. با سیستم وفاداری اختصاصی ما، هر فنجان قهوه شما را به دنیایی از جوایز و تخفیف‌های ویژه نزدیک‌تر می‌کند.
            </p>
            <div className="flex flex-wrap gap-5">
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="px-10 py-5 bg-primary text-white rounded-2xl shadow-2xl shadow-primary/40 hover:shadow-primary/50 hover:scale-[1.02] transition-all text-xl font-black"
              >
                شروع سفر طعم‌ها
              </button>
              <a 
                href="#menu"
                className="px-10 py-5 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 transition-all text-xl font-black flex items-center justify-center"
              >
                مشاهده منو
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-linear-to-tr from-primary/20 to-royal/20 rounded-full blur-[100px] opacity-60" />
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1478&auto=format&fit=crop" 
                alt="Haik Café Interior" 
                className="relative rounded-[40px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] z-10 aspect-[4/3] object-cover border-8 border-white"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl shadow-2xl z-20 flex items-center gap-5 border border-white/40 animate-float">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-secondary/30">
                  <Sparkles size={28} />
                </div>
                <div>
                  <p className="font-black text-lg">تخفیف هوشمند فعال!</p>
                  <p className="text-sm font-bold text-slate-500">مخصوص اولین سفارش شما</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 px-8 lg:px-16 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-4xl font-black mb-6 text-slate-900">خدمات اختصاصی هایک</h2>
            <div className="w-24 h-2 bg-linear-to-r from-primary to-accent rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <ServiceCard 
              icon={<ShieldCheck className="text-primary" size={36} />}
              title="امنیت هوشمند"
              description="تمام امتیازات و موجودی کیف پول شما در بستری فوق‌امن و غیرقابل نفوذ مدیریت می‌شود."
            />
            <ServiceCard 
              icon={<Sparkles className="text-secondary" size={36} />}
              title="باشگاه مشتریان VIP"
              description="با هر خرید، مستقیم به سمت سطوح بالاتر و تخفیف‌های ۴۰ درصدی حرکت کنید."
            />
            <ServiceCard 
              icon={<Coffee className="text-accent" size={36} />}
              title="باریستای رباتیک"
              description="دقت میلی‌متری در ترکیب دانه‌های قهوه برای رسیدن به طعمی که هرگز فراموش نخواهید کرد."
            />
          </div>
        </div>
      </section>

      {/* Smart Menu Preview */}
      <section id="menu" className="py-32 px-8 lg:px-16 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
             <div className="lg:col-span-4">
                <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">منوی هوشمند <br/> اختصاصی هایک</h2>
                <p className="text-lg text-slate-500 font-bold leading-relaxed mb-10 text-right">در اینجا فقط قهوه سرو نمی‌کنیم؛ ما بر اساس ساعت روز، آب و هوا و ذائقه قبلی شما، بهترین ترکیب را پیشنهاد می‌دهیم.</p>
                <button className="flex items-center gap-3 text-primary font-black text-xl group">
                  مشاهده تمام دسته‌بندی‌ها
                  <ArrowLeftCircle className="group-hover:-translate-x-2 transition-transform" />
                </button>
             </div>
             <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
                <MenuItem 
                  name="آیس لاته وانیل" 
                  price="۷۵,۰۰۰" 
                  tag="پیشنهاد ظهر"
                  image="https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop"
                />
                <MenuItem 
                  name="اسپرسو هایک بلند" 
                  price="۴۵,۰۰۰" 
                  tag="امضای کافه"
                  image="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600&auto=format&fit=crop"
                />
                <MenuItem 
                  name="کروسان کره‌ای" 
                  price="۵۵,۰۰۰" 
                  tag="تازه‌پخت"
                  image="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop"
                />
                <MenuItem 
                  name="قهوه دمی V60" 
                  price="۸۵,۰۰۰" 
                  tag="تخصصی"
                  image="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Loyalty Section */}
      <section id="loyalty" className="py-32 px-8 lg:px-16 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
           <div>
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-white/10 rounded-full border border-white/10 mb-8">
                <Star size={16} className="text-secondary" />
                <span className="text-[10px] font-black uppercase tracking-widest">Loyalty Program Elite</span>
              </div>
              <h2 className="text-5xl lg:text-7xl font-black mb-10 leading-tight">پاداش وفاداری <br/> فراتر از یک تخفیف</h2>
              <p className="text-xl text-slate-300 font-bold leading-relaxed mb-12 max-w-lg">در باشگاه مشتریان هایک، شما فقط یک شماره نیستید. ما تمام هزینه‌های شما را به امتیاز تبدیل می‌کنیم تا در هر لحظه بتوانید از جوایز هوشمند بهره‌مند شوید.</p>
              <div className="space-y-6">
                <LoyaltyFeature icon={<Sparkles className="text-secondary" />} text="تخفیف‌های پلکانی تا ۵۰ درصد" />
                <LoyaltyFeature icon={<Coffee className="text-primary" />} text="قهوه رایگان در روز تولد" />
                <LoyaltyFeature icon={<ShieldCheck className="text-accent" />} text="اولویت در سفارش‌های شلوغ" />
              </div>
           </div>
           <div className="relative">
              <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[48px] p-12 shadow-2xl relative overflow-hidden group">
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
                 <div className="flex items-center justify-between mb-12">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                       <User size={32} />
                    </div>
                    <div className="text-right">
                       <p className="text-slate-400 font-bold text-xs">کارت وفاداری مجازی</p>
                       <p className="text-2xl font-black mt-1">هایک پلاس</p>
                    </div>
                 </div>
                 <div className="space-y-4 mb-12">
                    <div className="flex justify-between text-sm font-bold opacity-60">
                       <span>۸۵٪ پیشرفت</span>
                       <span>سطح طلایی</span>
                    </div>
                    <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        className="h-full bg-linear-to-r from-primary to-accent"
                       />
                    </div>
                 </div>
                 <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="w-full py-5 bg-white text-slate-900 rounded-2xl font-black text-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-white/5"
                 >
                  عضویت در باشگاه
                 </button>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-slate-400 py-28 px-8 lg:px-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                <Coffee size={24} />
              </div>
              <span className="text-2xl font-bold text-slate-900">کافه هایک</span>
            </div>
            <p className="max-w-md leading-relaxed text-lg font-medium text-slate-500 mb-10">
              ما در کافه هایک تلاش می‌کنیم تا طعم واقعی قهوه را با تکنولوژی ادغام کنیم تا تجربه‌ای منحصر به فرد برای شما خلق کنیم.
            </p>
            <div className="flex gap-4">
               {["Twitter", "Instagram", "LinkedIn"].map(social => (
                 <div key={social} className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 hover:text-primary cursor-pointer transition-colors">
                    <span className="text-[10px] font-black uppercase">{social[0]}</span>
                 </div>
               ))}
            </div>
          </div>
          <div>
            <h4 className="text-slate-900 font-black mb-8 text-xl">لینک‌های سریع</h4>
            <ul className="space-y-5 font-bold">
              <li><a href="#" className="hover:text-primary transition-colors">منو قهوه</a></li>
              <li><a href="#loyalty" className="hover:text-primary transition-colors">باشگاه مشتریان</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">فرصت‌های شغلی</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">درباره ما</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-900 font-black mb-8 text-xl text-right">ارتباط با ما</h4>
            <div className="space-y-6 text-right">
              <p className="text-slate-500 font-bold leading-relaxed">تهران، سعادت‌آباد، خیابان علامه جنوبی، ساختمان هایک<br/>تلفن: ۰۲۱-۸۸۸۸۸۸۸۸</p>
              <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                 <p className="text-primary font-black text-sm mb-1 uppercase tracking-tighter">Support Email</p>
                 <p className="text-slate-700 font-bold">hello@haik.cafe</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-slate-100 text-sm font-bold text-center text-slate-400">
          © {new Date().getFullYear()} تمامی حقوق برای کافه هایک محفوظ است. توسعه یافته با ❤️ برای علاقه‌مندان به قهوه.
        </div>
      </footer>

      {/* Auth Modal */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsAuthModalOpen(false)}
               className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden"
             >
                <button 
                  onClick={() => setIsAuthModalOpen(false)}
                  className="absolute top-8 right-8 w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors z-10"
                >
                  <X size={20} />
                </button>
                <div className="p-12">
                   <div className="flex flex-col items-center mb-10 text-center">
                      <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-primary/20">
                         <User size={32} />
                      </div>
                      <h2 className="text-3xl font-black text-slate-900 mb-2">
                        {authMode === "login" ? "خوش آمدید" : "عویت در هایک"}
                      </h2>
                      <p className="text-slate-500 font-bold italic">
                        {authMode === "login" ? "وارد دنیای هوشمند هایک شوید" : "به جمع حرفه‌ای های قهوه بپیوندید"}
                      </p>
                   </div>

                   <form onSubmit={handleLogin} className="space-y-6">
                      <div className="relative">
                         <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400">
                           <Phone size={20} />
                         </span>
                         <input 
                          type="tel" 
                          required
                          placeholder="شماره موبایل (مثلا ۰۹۱۲۳۴۵۶۷۸۹)" 
                          className="w-full h-16 bg-slate-50 rounded-2xl pr-16 pl-6 border border-slate-100 font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-hidden"
                         />
                      </div>
                      <div className="relative">
                         <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400">
                           <Lock size={20} />
                         </span>
                         <input 
                          type="password" 
                          required
                          placeholder="کلمه عبور" 
                          className="w-full h-16 bg-slate-50 rounded-2xl pr-16 pl-6 border border-slate-100 font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-hidden"
                         />
                      </div>
                      <button 
                        type="submit"
                        className="w-full h-16 bg-primary text-white rounded-2xl font-black text-xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all"
                      >
                        {authMode === "login" ? "ورود به حساب" : "ثبت‌نام و عضویت"}
                      </button>
                   </form>

                   <div className="mt-10 pt-10 border-t border-slate-100 text-center">
                      <p className="text-slate-500 font-bold mb-4">
                        {authMode === "login" ? "هنوز حساب ندارید؟" : "قبلاً عضو شده‌اید؟"}
                      </p>
                      <button 
                        onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}
                        className="text-primary font-black text-lg hover:underline underline-offset-8"
                      >
                        {authMode === "login" ? "ایجاد حساب کاربری جدید" : "ورود به حساب کاربری"}
                      </button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 bg-slate-50 border border-slate-100 rounded-[32px] hover:shadow-2xl hover:shadow-slate-200/50 transition-all text-right group"
    >
      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 group-hover:bg-primary/5 transition-all">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-4 text-slate-800">{title}</h3>
      <p className="text-slate-500 leading-relaxed font-bold">{description}</p>
    </motion.div>
  );
}

function MenuItem({ name, price, tag, image }: { name: string, price: string, tag: string, image: string }) {
  return (
    <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex gap-6">
       <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 shadow-lg group-hover:scale-105 transition-transform">
          <img src={image} alt={name} className="w-full h-full object-cover" />
       </div>
       <div className="flex flex-col justify-center flex-1">
          <div className="inline-flex w-fit px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black rounded-lg mb-3 tracking-tighter uppercase whitespace-nowrap">
             {tag}
          </div>
          <h4 className="text-xl font-black text-slate-800 mb-2 truncate">{name}</h4>
          <div className="flex items-center gap-1">
             <span className="text-lg font-black text-primary">{price}</span>
             <span className="text-[10px] font-bold text-slate-400">تومان</span>
          </div>
       </div>
    </div>
  );
}

function LoyaltyFeature({ icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-4 group">
       <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors shrink-0">
          {icon}
       </div>
       <span className="text-lg font-bold text-slate-400 group-hover:text-white transition-colors">{text}</span>
    </div>
  )
}

