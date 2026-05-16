import { motion, AnimatePresence } from "motion/react";
import { LayoutDashboard, Wallet, Gift, ShoppingBag, User as UserIcon, LogOut, ChevronLeft, Bell, Search, Star, CreditCard, Sparkles, CheckCircle2, Timer, Flame, Coffee, Ticket, Settings as SettingsIcon, MapPin, Phone, History, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { Link } from "react-router-dom";
import React, { useState } from "react";

type Tab = "dashboard" | "awards" | "discounts" | "wallet" | "orders" | "settings";

export default function UserPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [isActivating, setIsActivating] = useState<string | null>(null);

  const handleActivate = (id: string) => {
    setIsActivating(id);
    setTimeout(() => setIsActivating(null), 2000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-72 lg:w-80 border-l border-slate-200 bg-white flex flex-col shadow-sm hidden md:flex shrink-0">
        <div className="p-8 border-b border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-primary/30">
            H
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">کافه <span className="text-primary italic">هایک</span></h1>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 px-4">منوی دسترسی</div>
          <SidebarLink 
            icon={<LayoutDashboard size={22} />} 
            label="داشبورد" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")}
          />
          <SidebarLink 
            icon={<Gift size={22} />} 
            label="جوایز هوشمند" 
            active={activeTab === "awards"} 
            onClick={() => setActiveTab("awards")}
          />
          <SidebarLink 
            icon={<Ticket size={22} />} 
            label="کدهای تخفیف" 
            active={activeTab === "discounts"} 
            onClick={() => setActiveTab("discounts")}
          />
          <SidebarLink 
            icon={<Wallet size={22} />} 
            label="موجودی کیف پول" 
            active={activeTab === "wallet"} 
            onClick={() => setActiveTab("wallet")}
          />
          <SidebarLink 
            icon={<History size={22} />} 
            label="تاریخچه سفارشات" 
            active={activeTab === "orders"} 
            onClick={() => setActiveTab("orders")}
          />
          <SidebarLink 
            icon={<SettingsIcon size={22} />} 
            label="تنظیمات حساب" 
            active={activeTab === "settings"} 
            onClick={() => setActiveTab("settings")}
          />
        </nav>

        <div className="p-6">
          <div className="bg-slate-900 text-white p-6 rounded-3xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="text-xs opacity-60 mb-2 font-bold">وضعیت وفاداری</div>
              <div className="font-black text-lg mb-4 italic">سطح نقره‌ای</div>
              <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden mb-3">
                <div className="bg-secondary h-full w-[65%] rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
              </div>
              <div className="text-[11px] opacity-80 text-left font-bold tracking-tighter">۶۵٪ تا سطح طلایی</div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
          </div>
          
          <Link to="/" className="flex items-center gap-3 px-6 py-4 mt-6 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold group">
            <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
            <span>خروج از سیستم</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-24 bg-white border-b border-slate-200 flex items-center justify-between px-10 shrink-0">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-black text-slate-800">
              {activeTab === "dashboard" ? "داشبورد کاربری" : 
               activeTab === "awards" ? "جوایز و پاداش‌های هوشمند" :
               activeTab === "discounts" ? "کدهای تخفیف اختصاصی" :
               activeTab === "wallet" ? "مدیریت کیف پول" :
               activeTab === "orders" ? "سابقه سفارش‌ها" : "پروفایل کاربری"}
            </h2>
            <div className="flex gap-2">
              <span className="px-4 py-1.5 bg-accent/10 text-accent text-[11px] font-black rounded-full uppercase tracking-wider">Online</span>
              <span className="px-4 py-1.5 bg-primary/10 text-primary text-[11px] font-black rounded-full uppercase tracking-wider">Verified User</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary/30 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="text-left">
                <div className="font-black text-slate-800 text-sm">مهران راد</div>
                <div className="text-slate-400 text-[10px] font-bold">mehran@haik.cafe</div>
              </div>
              <div className="w-12 h-12 rounded-2xl ring-4 ring-slate-50 border-2 border-white shadow-xl overflow-hidden group-hover:scale-105 transition-transform">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mehran" alt="Avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 p-10 overflow-y-auto bg-slate-50/50">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                {/* Top Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-10">
                  <StatCard 
                    title="موجودی کل" 
                    value="۴۵۰,۰۰۰" 
                    unit="تومان"
                    icon={<Wallet className="text-white" size={24} />} 
                    color="gradient-primary" 
                  />
                  <StatCard 
                    title="سطح فعلی" 
                    value="نقره‌ای" 
                    unit="VIP"
                    icon={<Star className="text-white" size={24} />} 
                    color="bg-secondary" 
                  />
                  <StatCard 
                    title="تخفیف فعال" 
                    value="۱۵" 
                    unit="درصد"
                    icon={<Gift className="text-white" size={24} />} 
                    color="bg-accent" 
                  />
                </div>

                <div className="grid lg:grid-cols-12 gap-8 mb-10">
                  {/* Progress Card */}
                  <div className="lg:col-span-8 bg-white border border-slate-200 rounded-[32px] p-10 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                      <ShoppingBag size={180} />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-10">
                        <div>
                          <h2 className="text-2xl font-black text-slate-800 mb-2">پیشرفت وفاداری</h2>
                          <p className="text-slate-400 font-bold text-sm text-right">شما در حال نزدیک شدن به جوایز بزرگتر هستید!</p>
                        </div>
                        <span className="text-4xl font-black text-primary tracking-tighter">۷۵%</span>
                      </div>
                      
                      <div className="relative h-6 bg-slate-100 rounded-full overflow-hidden mb-12 border-4 border-slate-50 shadow-inner text-right">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "75%" }}
                          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-linear-to-r from-primary via-royal to-accent rounded-full shadow-[0_0_20px_rgba(99,102,241,0.4)]" 
                        />
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4">
                        <LevelBadge label="برنزی" completed />
                        <LevelBadge label="نقره‌ای" active />
                        <LevelBadge label="طلایی" />
                        <LevelBadge label="الماس" />
                      </div>
                    </div>
                  </div>

                  {/* Quick Info */}
                  <div className="lg:col-span-4 flex flex-col gap-8">
                    <div className="flex-1 bg-royal text-white rounded-[32px] p-8 relative overflow-hidden group">
                      <div className="relative z-10 text-center flex flex-col items-center h-full">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:rotate-12 transition-transform">
                          <Coffee size={32} />
                        </div>
                        <h3 className="text-xl font-black mb-2">هدیه وفاداری</h3>
                        <p className="text-sm opacity-80 font-bold leading-relaxed mb-6">۱۵۰ امتیاز تا دریافت یک آیس لاته رایگان!</p>
                        <button 
                          onClick={() => setActiveTab("awards")}
                          className="mt-auto w-full py-4 bg-white text-royal rounded-2xl font-black text-sm shadow-xl shadow-royal/20 hover:scale-105 transition-all"
                        >
                          مشاهده جوایز
                        </button>
                      </div>
                      <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
                    </div>
                  </div>
                </div>

                {/* Quick Awards */}
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-black text-slate-800">آپشن‌های هوشمند امروز</h2>
                  <button onClick={() => setActiveTab("awards")} className="text-primary font-black text-sm hover:underline underline-offset-8">مشاهده همه</button>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  <OptionCard 
                    id="opt1"
                    title="تخفیف کیک و دسر" 
                    description="۲۰٪ تخفیف روی تمام کیک‌های تازه‌پخت همین امروز برای شما فعال است."
                    expiry="۴ ساعت"
                    color="secondary"
                    isActivating={isActivating === "opt1"}
                    onActivate={() => handleActivate("opt1")}
                  />
                  <OptionCard 
                    id="opt2"
                    title="سفارش اولویت‌دار" 
                    description="سفارش شما در صدر لیست بارتندر قرار می‌گیرد. (بدون معطلی)"
                    expiry="دائم"
                    color="primary"
                    isActivating={isActivating === "opt2"}
                    onActivate={() => handleActivate("opt2")}
                  />
                  <OptionCard 
                    id="opt3"
                    title="یک + یک رایگان" 
                    description="با خرید هر قهوه دمی، یک فنجان قهوه ترک میهمان ما باشید."
                    expiry="۲ ساعت"
                    color="accent"
                    isActivating={isActivating === "opt3"}
                    onActivate={() => handleActivate("opt3")}
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "awards" && (
              <motion.div 
                key="awards"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-6xl mx-auto"
              >
                <div className="bg-linear-to-r from-primary to-royal text-white rounded-[40px] p-12 mb-12 relative overflow-hidden">
                   <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6 bg-white/10 w-fit px-4 py-2 rounded-full border border-white/10">
                        <Sparkles size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Smart Discount Engine v2.0</span>
                      </div>
                      <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">پاداش وفاداری شما <br/> همگام با سلیقه شما</h2>
                      <p className="max-w-xl text-lg font-bold opacity-80 leading-relaxed mb-10">الگوریتم‌های هوشمند هایک، بر اساس علایق شما بهترین تخفیف‌ها را پیشنهاد می‌دهند. هرچه بیشتر بنوشید، تخفیف‌ها جذاب‌تر می‌شوند.</p>
                      <div className="flex gap-4">
                        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10">
                          <div className="text-xs opacity-60 mb-1 font-black">امتیاز فعلی</div>
                          <div className="text-2xl font-black italic">۸۵۰ PTS</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10">
                          <div className="text-xs opacity-60 mb-1 font-black">تخفیف میانگین</div>
                          <div className="text-2xl font-black italic">۲۲٪ AVG</div>
                        </div>
                      </div>
                   </div>
                   <div className="absolute top-1/2 -left-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2"></div>
                   <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/20 rounded-full blur-[100px]"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
                   <AwardCard 
                      icon={<Flame className="text-orange-500" />}
                      title="تخفیف آتشین دوشنبه"
                      pts="۱۰۰"
                      desc="۴۰٪ تخفیف روی منوی نوشیدنی‌های گرم"
                      id="aw1"
                      isActivating={isActivating === "aw1"}
                      onActivate={() => handleActivate("aw1")}
                   />
                   <AwardCard 
                      icon={<Coffee className="text-primary" />}
                      title="یک قهوه کامل میهمان ما"
                      pts="۴۰۰"
                      desc="قابل استفاده برای هر نوع قهوه تا سقف ۶۰ هزار تومان"
                      id="aw2"
                      isActivating={isActivating === "aw2"}
                      onActivate={() => handleActivate("aw2")}
                   />
                   <AwardCard 
                      icon={<Timer className="text-accent" />}
                      title="صبحانه خوش‌آتیه"
                      pts="۲۵۰"
                      desc="۳۰٪ تخفیف روی منوی صبحانه قبل از ساعت ۱۰ صبح"
                      id="aw3"
                      isActivating={isActivating === "aw3"}
                      onActivate={() => handleActivate("aw3")}
                   />
                   <AwardCard 
                      icon={<ShoppingBag className="text-royal" />}
                      title="بسته قهوه خانگی"
                      pts="۱۵۰۰"
                      desc="یک بسته ۲۵۰ گرمی دان قهوه هایک (بلند اختصاصی)"
                      id="aw4"
                      isActivating={isActivating === "aw4"}
                      onActivate={() => handleActivate("aw4")}
                   />
                </div>
              </motion.div>
            )}

            {activeTab === "discounts" && (
              <motion.div 
                key="discounts"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-6xl mx-auto space-y-10"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <DiscountTicket 
                    code="HAIK2024"
                    discount="۳۰٪"
                    title="تخفیف اولین سفارش ماه"
                    desc="مخصوص اعضای طلایی و نقره‌ای باشگاه"
                    type="primary"
                  />
                  <DiscountTicket 
                    code="MORNING7"
                    discount="۵۰٪"
                    title="تخفیف صبحانه (۷ تا ۹)"
                    desc="فقط برای منوی گرم و کیک‌های روز"
                    type="accent"
                  />
                  <DiscountTicket 
                    code="CAFE-FRIEND"
                    discount="۱۵٪"
                    title="دعوت از دوستان"
                    desc="بابت ثبت سفارش توسط دوستان شما"
                    type="secondary"
                  />
                  <DiscountTicket 
                    code="HB-MEHRAN"
                    discount="۱۰۰٪"
                    title="قهوه رایگان تولد"
                    desc="اعتبار تا پایان هفته جاری"
                    type="royal"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "wallet" && (
              <motion.div 
                key="wallet"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-5xl mx-auto"
              >
                <div className="grid md:grid-cols-12 gap-10">
                   <div className="md:col-span-4 space-y-8">
                      <div className="bg-slate-900 text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
                         <div className="relative z-10">
                            <p className="text-xs font-black opacity-60 mb-2 uppercase tracking-widest">موجودی فعلی</p>
                            <h3 className="text-4xl font-black italic mb-10">۴۵۰,۰۰۰<span className="text-sm mr-2 opacity-60">تومان</span></h3>
                            <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm hover:scale-102 transition-all">شارژ حساب</button>
                         </div>
                         <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                      </div>
                      <div className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm">
                         <h4 className="font-black text-slate-800 mb-6">درگاه‌های متصل</h4>
                         <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                               <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">Z</div>
                               <div className="flex-1">
                                  <p className="text-xs font-black">زرین‌پال</p>
                                  <p className="text-[10px] text-slate-400 font-bold">تراکنش مستقیم</p>
                               </div>
                               <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                            </div>
                         </div>
                      </div>
                   </div>
                   <div className="md:col-span-8 bg-white border border-slate-200 rounded-[40px] p-10 shadow-sm">
                      <div className="flex items-center justify-between mb-10">
                         <h3 className="text-xl font-black text-slate-800">آخرین تراکنش‌ها</h3>
                         <button className="text-primary font-black text-xs">دریافت صورت‌حساب</button>
                      </div>
                      <div className="space-y-6">
                         <TransactionItem type="out" label="سفارش #۳۴۴۲" date="۲۴ اردیبهشت" amount="۷۵,۰۰۰" />
                         <TransactionItem type="in" label="شارژ کیف پول" date="۲۲ اردیبهشت" amount="۵۰۰,۰۰۰" />
                         <TransactionItem type="out" label="سفارش #۳۴۱۰" date="۲۰ اردیبهشت" amount="۴۵,۰۰۰" />
                         <TransactionItem type="out" label="سفارش #۳۳۹۸" date="۱۸ اردیبهشت" amount="۱۲۰,۰۰۰" />
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === "orders" && (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto"
              >
                <div className="bg-white border border-slate-200 rounded-[40px] overflow-hidden shadow-sm">
                   <div className="p-10 border-b border-slate-100 flex items-center justify-between">
                      <h3 className="text-xl font-black text-slate-800">تاریخچه سفارشات شما</h3>
                      <div className="flex gap-4">
                         <div className="px-5 py-2 bg-slate-50 rounded-xl text-xs font-black text-slate-400 border border-slate-100">فیلتر زمانی</div>
                      </div>
                   </div>
                   <div className="overflow-x-auto text-right">
                      <table className="w-full">
                         <thead>
                            <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                               <th className="px-10 py-6 text-right">شناسه سفارش</th>
                               <th className="px-10 py-6 text-right">تاریخ</th>
                               <th className="px-10 py-6 text-right">محصولات</th>
                               <th className="px-10 py-6 text-right">مبلغ کل</th>
                               <th className="px-10 py-6 text-right">وضعیت</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-100 font-bold">
                            <OrderRow id="#۳۴۴۲" date="۱۴۰۳/۰۲/۲۴" items="آیس لاته، کیک شکلاتی" total="۷۵,۰۰۰" status="تحویل شده" />
                            <OrderRow id="#۳۴۱۰" date="۱۴۰۳/۰۲/۲۰" items="اسپرسو هایک، کروسان" total="۴۵,۰۰۰" status="تحویل شده" />
                            <OrderRow id="#۳۳۹۸" date="۱۴۰۳/۰۲/۱۸" items="پک ۲۵۰ گرمی قهوه" total="۱۲۰,۰۰۰" status="تحویل شده" />
                         </tbody>
                      </table>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                <div className="bg-white border border-slate-200 rounded-[40px] p-12 shadow-sm">
                   <div className="flex items-center gap-8 mb-12 border-b border-slate-100 pb-12">
                      <div className="relative group">
                         <div className="w-32 h-32 rounded-[32px] overflow-hidden ring-8 ring-slate-50 border-4 border-white shadow-2xl">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mehran" alt="Avatar" />
                         </div>
                         <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-all">
                            <Sparkles size={18} />
                         </button>
                      </div>
                      <div>
                         <h3 className="text-2xl font-black text-slate-800 mb-2">مهران راد</h3>
                         <p className="text-slate-400 font-bold">سطح وفاداری: <span className="text-primary italic">نقره‌ای (VIP)</span></p>
                      </div>
                   </div>

                   <form className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400 uppercase mr-4">نام و نام خانوادگی</label>
                         <input type="text" defaultValue="مهران راد" className="w-full h-16 bg-slate-50 rounded-2xl px-6 font-bold border border-slate-100 outline-none focus:ring-4 focus:ring-primary/10 transition-all" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-black text-slate-400 uppercase mr-4">شماره تماس</label>
                         <input type="tel" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" className="w-full h-16 bg-slate-50 rounded-2xl px-6 font-bold border border-slate-100 outline-none focus:ring-4 focus:ring-primary/10 transition-all font-mono" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                         <label className="text-xs font-black text-slate-400 uppercase mr-4">آدرس ایمیل</label>
                         <input type="email" defaultValue="mehran@haik.cafe" className="w-full h-16 bg-slate-50 rounded-2xl px-6 font-bold border border-slate-100 outline-none focus:ring-4 focus:ring-primary/10 transition-all font-mono" />
                      </div>
                      <div className="md:col-span-2 pt-6">
                         <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg shadow-2xl shadow-slate-900/10 hover:translate-y-[-2px] active:scale-95 transition-all">ذخیره تغییرات پروفایل</button>
                      </div>
                   </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all duration-300 group ${
      active 
        ? "bg-indigo-50 text-primary border-r-[6px] border-primary shadow-sm" 
        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 border-r-[6px] border-transparent"
    }`}>
      <div className={`${active ? "text-primary" : "text-slate-400 group-hover:text-primary transition-colors"}`}>
        {icon}
      </div>
      <span className="font-black text-sm uppercase tracking-tight">{label}</span>
      {active && <ChevronLeft size={18} className="mr-auto opacity-50 transition-transform group-hover:translate-x-[-4px]" />}
    </div>
  );
}

function StatCard({ title, value, unit, icon, color }: { title: string, value: string, unit: string, icon: any, color: string }) {
  return (
    <div className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden relative">
      <div className="absolute bottom-0 right-0 p-4 translate-x-2 translate-y-2 opacity-10 scale-150 rotate-[-15deg] group-hover:rotate-0 transition-all duration-500 text-slate-900">
        {icon}
      </div>
      <div className="flex items-center justify-between mb-8">
        <span className="font-black text-slate-400 text-[10px] uppercase tracking-widest">{title}</span>
        <div className={`w-12 h-12 ${color.startsWith('gradient') ? 'gradient-primary' : color} rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20`}>
          {icon}
        </div>
      </div>
      <div className="relative z-10 flex items-baseline gap-2">
        <h3 className="text-4xl font-black text-slate-800 tracking-tighter italic">{value}</h3>
        <span className="text-xs font-black text-slate-400 uppercase tracking-tighter">{unit}</span>
      </div>
    </div>
  );
}

function LevelBadge({ label, active = false, completed = false }: { label: string, active?: boolean, completed?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all ${
        completed ? "bg-accent border-accent text-white shadow-lg shadow-accent/20" : 
        active ? "bg-white border-primary text-primary shadow-2xl shadow-primary/25 scale-110" : 
        "bg-slate-50 border-slate-200 text-slate-300"
      }`}>
        {completed ? <CheckCircle2 size={24} /> : active ? <Star size={24} fill="currentColor" /> : <div className="font-black text-lg">{label[0]}</div>}
      </div>
      <span className={`text-[11px] font-black uppercase tracking-widest ${active ? "text-primary" : completed ? "text-accent" : "text-slate-400"}`}>
        {label}
      </span>
    </div>
  );
}

function OptionCard({ id, title, description, expiry, color, onActivate, isActivating }: { id: string, title: string, description: string, expiry: string, color: string, onActivate: () => void, isActivating: boolean }) {
  const colorMap: any = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    accent: "bg-accent"
  };
  
  return (
    <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col group hover:border-primary/30 hover:shadow-xl transition-all relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-2 h-full ${colorMap[color] || 'bg-primary'} opacity-0 group-hover:opacity-100 transition-opacity`} />
      <div className={`w-14 h-1.5 rounded-full ${colorMap[color] || 'bg-primary'} mb-8 shadow-[0_0_10px_currentColor]`} />
      <h3 className="text-xl font-black mb-4 text-slate-800 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm font-bold text-slate-400 leading-relaxed mb-8 flex-1">{description}</p>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
          <Timer size={14} className="text-slate-400" />
          <span className="text-[10px] font-black text-slate-500 uppercase">{expiry} تا انقضا</span>
        </div>
        <button 
          onClick={onActivate}
          disabled={isActivating}
          className={`text-sm font-black flex items-center gap-2 transition-all ${isActivating ? 'text-accent' : 'text-primary hover:gap-3'}`}
        >
          {isActivating ? (
            <>
              <CheckCircle2 size={18} />
              فعال شد
            </>
          ) : (
            <>
              فعال‌سازی <ChevronLeft size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function DiscountTicket({ code, discount, title, desc, type }: any) {
  const colors: any = {
    primary: "from-primary to-royal text-white",
    accent: "from-accent to-emerald-500 text-white",
    secondary: "from-secondary to-orange-600 text-white",
    royal: "from-royal to-purple-800 text-white"
  };

  return (
    <div className={`relative bg-linear-to-br ${colors[type]} rounded-[32px] p-8 overflow-hidden shadow-xl group`}>
       <div className="absolute top-0 right-0 p-10 opacity-10 scale-150 rotate-12 group-hover:scale-110 transition-transform">
         <Ticket size={200} />
       </div>
       <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
             <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <Sparkles size={24} />
             </div>
             <span className="font-black text-4xl italic tracking-tighter">{discount}</span>
          </div>
          <h3 className="text-xl font-black mb-1">{title}</h3>
          <p className="text-xs font-bold opacity-80 mb-8">{desc}</p>
          <div className="flex items-center justify-between bg-black/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
             <span className="font-mono font-black text-lg tracking-widest">{code}</span>
             <button className="px-4 py-2 bg-white text-slate-900 rounded-xl text-[10px] font-black uppercase hover:scale-105 active:scale-95 transition-all">کپی کد</button>
          </div>
       </div>
    </div>
  );
}

function OrderRow({ id, date, items, total, status }: any) {
  return (
    <tr className="hover:bg-slate-50/80 transition-colors">
       <td className="px-10 py-6 text-slate-400 font-mono italic">{id}</td>
       <td className="px-10 py-6 text-slate-800">{date}</td>
       <td className="px-10 py-6 text-slate-600">{items}</td>
       <td className="px-10 py-6 text-primary font-black italic">{total} تومان</td>
       <td className="px-10 py-6">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
             <span className="text-[10px] font-black text-emerald-600 uppercase tracking-tighter">{status}</span>
          </div>
       </td>
    </tr>
  );
}

function TransactionItem({ type, label, date, amount }: any) {
  return (
    <div className="flex items-center justify-between group">
       <div className="flex items-center gap-5">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 ${type === 'in' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
             {type === 'in' ? <ArrowDownLeft size={24} /> : <ArrowUpRight size={24} />}
          </div>
          <div>
             <p className="font-black text-slate-800 text-sm mb-1">{label}</p>
             <p className="text-[10px] text-slate-400 font-bold">{date}</p>
          </div>
       </div>
       <div className={`text-lg font-black italic ${type === 'in' ? 'text-emerald-500' : 'text-red-500'}`}>
          {type === 'in' ? '+' : '-'}{amount}
       </div>
    </div>
  );
}

function AwardCard({ icon, title, pts, desc, id, onActivate, isActivating }: any) {
  return (
    <div className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all group">
       <div className="flex items-center justify-between mb-8">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-primary/5 group-hover:scale-110 transition-all">
            {icon}
          </div>
          <div className="text-right">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">هزینه امتیاز</div>
            <div className="text-lg font-black text-slate-800 tracking-tighter">{pts} PTS</div>
          </div>
       </div>
       <h3 className="text-xl font-black mb-3 text-slate-800">{title}</h3>
       <p className="text-xs font-bold text-slate-400 leading-relaxed mb-8 h-10">{desc}</p>
       <button 
        onClick={onActivate}
        disabled={isActivating}
        className={`w-full py-4 rounded-2xl font-black text-xs transition-all ${
          isActivating 
          ? 'bg-accent/10 text-accent border border-accent/20' 
          : 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 hover:shadow-slate-900/20 active:scale-95'
        }`}
       >
         {isActivating ? "در حال پردازش..." : "تبدیل امتیاز به پاداش"}
       </button>
    </div>
  )
}

