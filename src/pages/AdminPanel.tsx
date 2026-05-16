import { motion, AnimatePresence } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { LayoutGrid, Users, DollarSign, TrendingUp, Settings, Bell, Search, Filter, Download, Coffee, ShoppingBag, ArrowUpRight, ChevronLeft, Ticket, Plus, MoreVertical, Edit, Trash2, ShieldCheck, MapPin, Globe, Star } from "lucide-react";
import React, { useState } from "react";

const salesData = [
  { name: 'شنبه', sales: 4000 },
  { name: 'یکشنبه', sales: 3000 },
  { name: 'دوشنبه', sales: 5000 },
  { name: 'سه‌شنبه', sales: 2780 },
  { name: 'چهارشنبه', sales: 1890 },
  { name: 'پنجشنبه', sales: 6390 },
  { name: 'جمعه', sales: 8490 },
];

const customerData = [
  { name: 'طلایی', value: 45, color: '#6366f1' },
  { name: 'نقره‌ای', value: 85, color: '#14b8a6' },
  { name: 'برنزی', value: 120, color: '#8b5cf6' },
  { name: 'جدید', value: 30, color: '#f97316' },
];

type AdminTab = "dashboard" | "customers" | "reports" | "loyalty" | "discounts" | "settings";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Admin Sidebar */}
      <aside className="w-72 lg:w-80 border-l border-slate-200 bg-slate-900 text-slate-400 p-8 hidden lg:flex flex-col shrink-0">
        <div className="flex items-center gap-4 mb-12 text-white px-2">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Coffee size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight italic">هایک ادمین</span>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 px-4 font-mono">Administration</div>
          <AdminSidebarLink 
            icon={<LayoutGrid size={22} />} 
            label="پیشخوان" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")}
          />
          <AdminSidebarLink 
            icon={<Users size={22} />} 
            label="بانک مشتریان" 
            active={activeTab === "customers"} 
            onClick={() => setActiveTab("customers")}
          />
          <AdminSidebarLink 
            icon={<DollarSign size={22} />} 
            label="گزارشات مالی" 
            active={activeTab === "reports"} 
            onClick={() => setActiveTab("reports")}
          />
          <AdminSidebarLink 
            icon={<TrendingUp size={22} />} 
            label="روند وفاداری" 
            active={activeTab === "loyalty"} 
            onClick={() => setActiveTab("loyalty")}
          />
          <AdminSidebarLink 
            icon={<Ticket size={22} />} 
            label="کمپین‌های تخفیف" 
            active={activeTab === "discounts"} 
            onClick={() => setActiveTab("discounts")}
          />
          <AdminSidebarLink 
            icon={<Settings size={22} />} 
            label="تنظیمات فنی" 
            active={activeTab === "settings"} 
            onClick={() => setActiveTab("settings")}
          />
        </nav>

        <div className="mt-auto bg-white/5 backdrop-blur-md border border-white/5 p-6 rounded-3xl group">
          <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-tighter">وضعیت سرور مرکزی</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white">
              <div className="w-2.5 h-2.5 bg-accent rounded-full animate-pulse shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
              <span className="text-sm font-black">پایدار و امن</span>
            </div>
            <ArrowUpRight size={16} className="text-slate-600 group-hover:text-white transition-colors" />
          </div>
        </div>
      </aside>

      {/* Admin Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-24 bg-white border-b border-slate-200 flex items-center justify-between px-10 shrink-0">
          <div className="relative w-full max-w-lg text-right">
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="جستجوی پیشرفته..." 
              className="w-full h-14 bg-slate-50 rounded-2xl pr-14 pl-6 border border-slate-100 font-bold focus:ring-4 focus:ring-primary/10 transition-all outline-hidden text-sm"
            />
          </div>
          <div className="flex items-center gap-6">
            <button className="h-14 px-8 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm group">
              <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
              دریافت گزارش
            </button>
            <button className="h-14 w-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/10 relative">
              <Bell size={22} />
              <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-slate-900" />
            </button>
          </div>
        </header>

        <div className="flex-1 p-10 overflow-y-auto bg-slate-50/50">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-7xl mx-auto"
              >
                {/* Top Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
                  <AdminStatCard title="فروش روزانه" value="۱۲,۴۵۰" icon={<DollarSign className="text-primary" size={24} />} trend="+۱۲٪" />
                  <AdminStatCard title="کاربران نوورود" value="۴۸" icon={<Users className="text-accent" size={24} />} trend="+۵٪" />
                  <AdminStatCard title="سفارشات جدید" value="۳۴۲" icon={<ShoppingBag className="text-secondary" size={24} />} trend="+۱۵٪" />
                  <AdminStatCard title="امتیازات وفاداری" value="۸,۹۰۰" icon={<TrendingUp className="text-royal" size={24} />} trend="+۸٪" />
                </div>

                {/* Charts Section */}
                <div className="grid lg:grid-cols-12 gap-8 mb-10">
                  <div className="lg:col-span-8 bg-white p-10 rounded-[32px] shadow-sm border border-slate-200 relative overflow-hidden group">
                    <div className="flex items-center justify-between mb-10">
                      <div>
                        <h3 className="text-xl font-black text-slate-800">تحلیل روند فروش</h3>
                        <p className="text-sm font-bold text-slate-400 mt-1 text-right">درآمد هفتگی با تفکیک روزهای تعطیل</p>
                      </div>
                      <select className="bg-slate-50 border-2 border-slate-100 rounded-xl text-xs font-black px-5 py-3 outline-hidden cursor-pointer">
                        <option>۷ روز گذشته</option>
                        <option>۳۰ روز گذشته</option>
                      </select>
                    </div>
                    <div className="h-[350px] w-full text-right font-mono">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={salesData}>
                          <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#94a3b8', fontWeight: 'bold', fontSize: 12 }} 
                            dy={10}
                          />
                          <YAxis hide />
                          <Tooltip 
                            contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', direction: 'rtl', padding: '20px' }}
                            itemStyle={{ fontWeight: 'black', color: '#6366f1' }}
                          />
                          <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white p-10 rounded-[32px] shadow-sm border border-slate-200">
                    <h3 className="text-xl font-black text-slate-800 mb-10 text-center">ترکیب وفاداری</h3>
                    <div className="h-[280px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={customerData}>
                          <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                            {customerData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontWeight: 'bold' }} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-5 mt-10">
                      {customerData.map((item) => (
                        <div key={item.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full shadow-lg" style={{ backgroundColor: item.color }} />
                            <span className="text-sm font-black text-slate-600">{item.name}</span>
                          </div>
                          <span className="text-sm font-black text-slate-900">{item.value} نفر</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recent Users Table */}
                <div className="bg-white rounded-[32px] shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-10 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xl font-black text-slate-800">آخرین تراکنش‌های سیستم</h3>
                    <button className="text-primary font-black text-sm hover:underline underline-offset-8">مشاهده دفتر کل</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-right">
                      <thead>
                        <tr className="bg-slate-50 text-slate-400 text-xs font-black uppercase tracking-widest">
                          <th className="px-10 py-6 text-right">نام کاربر</th>
                          <th className="px-10 py-6 text-right">شناسه تماس</th>
                          <th className="px-10 py-6 text-right">سطح هوشمند</th>
                          <th className="px-10 py-6 text-right">مبلغ (تومان)</th>
                          <th className="px-10 py-6 text-right">وضعیت نهایی</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <UserRow name="علی رضایی" phone="۰۹۱۲۳۴۵۶۷۸۹" level="طلایی" balance="۱,۲۰۰,۰۰۰" status="فعال" />
                        <UserRow name="سارا کریمی" phone="۰۹۳۵۰۰۰۱۱۱۱" level="نقره‌ای" balance="۴۵۰,۰۰۰" status="فعال" />
                        <UserRow name="محمد حسینی" phone="۰۹۱۹۸۸۸۷۷۶۶" level="برنزی" balance="۸۰,۰۰۰" status="غیرفعال" />
                        <UserRow name="نیلوفر پارسا" phone="۰۹۱۲۹۹۹۲۲۱۱" level="نقره‌ای" balance="۶۷۰,۰۰۰" status="فعال" />
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "customers" && (
              <motion.div 
                key="customers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto space-y-8"
              >
                 <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-slate-800 italic">بانک مشتریان هایک</h2>
                    <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm flex items-center gap-2">
                       <Plus size={18} /> افزودن کاربر جدید
                    </button>
                 </div>
                 <div className="bg-white rounded-[32px] border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-8 border-b border-slate-100 flex items-center gap-4">
                       <div className="relative flex-1">
                          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <input type="text" placeholder="جستجو بر اساس نام، شماره یا سطح..." className="w-full h-12 bg-slate-50 border border-slate-100 rounded-xl pr-12 pl-6 font-bold text-sm" />
                       </div>
                       <button className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400"><Filter size={20} /></button>
                    </div>
                    <div className="overflow-x-auto">
                       <table className="w-full text-right font-bold">
                          <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                             <tr>
                                <th className="px-10 py-5">نام مشتری</th>
                                <th className="px-10 py-5">سطح وفاداری</th>
                                <th className="px-10 py-5">مجموع خرید</th>
                                <th className="px-10 py-5">تعداد جوایز</th>
                                <th className="px-10 py-5">عملیات</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                             <CustomerRecord name="مهران راد" level="نقره‌ای" total="۴,۵۰۰,۰۰۰" awards="۱۲" />
                             <CustomerRecord name="علیرضا امیری" level="طلایی" total="۱۲,۸۰۰,۰۰۰" awards="۴۵" />
                             <CustomerRecord name="ثنا کریمی" level="برنزی" total="۸۵۰,۰۰۰" awards="۳" />
                             <CustomerRecord name="امیرحسین زارع" level="جدید" total="۰" awards="۰" />
                          </tbody>
                       </table>
                    </div>
                 </div>
              </motion.div>
            )}

            {activeTab === "loyalty" && (
              <motion.div 
                key="loyalty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto space-y-10"
              >
                 <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-linear-to-tr from-primary to-royal p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden">
                       <div className="relative z-10">
                          <p className="text-xs font-black opacity-60 mb-2">نرخ تبدیل امتیاز</p>
                          <h3 className="text-2xl font-black mb-6">۱,۰۰۰ تومان = ۱ امتیاز</h3>
                          <button className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-[10px] font-black border border-white/20">ویرایش قانون</button>
                       </div>
                    </div>
                    <div className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm">
                       <p className="text-xs font-black text-slate-400 mb-2">کاربران فعال وفاداری</p>
                       <h3 className="text-3xl font-black text-slate-800 italic">۱,۳۴۲ نفر</h3>
                    </div>
                    <div className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm">
                       <p className="text-xs font-black text-slate-400 mb-2">جوایز اهدا شده ماه</p>
                       <h3 className="text-3xl font-black text-slate-800 italic">۸۴ مورد</h3>
                    </div>
                 </div>
                 
                 <div className="bg-white rounded-[32px] border border-slate-200 p-10 shadow-sm">
                    <h3 className="text-xl font-black text-slate-800 mb-8">مدیریت سطوح کاربری</h3>
                    <div className="space-y-6">
                       <LevelRule name="برنزی" threshold="۰" color="bg-orange-400" discount="۵٪" privilege="دسترسی عادی" />
                       <LevelRule name="نقره‌ای" threshold="۵,۰۰۰,۰۰۰" color="bg-slate-400" discount="۱۲٪" privilege="سفارش اولویت‌دار" />
                       <LevelRule name="طلایی" threshold="۱۵,۰۰۰,۰۰۰" color="bg-yellow-500" discount="۲۰٪" privilege="منوی مخفی + تولد" />
                    </div>
                 </div>
              </motion.div>
            )}

            {activeTab === "discounts" && (
              <motion.div 
                key="discounts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto space-y-8"
              >
                 <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-slate-800">کمپین‌های تخفیف</h2>
                    <button className="px-6 py-3 bg-primary text-white rounded-2xl font-black text-sm flex items-center gap-2">
                       <Plus size={18} /> ساخت کمپین جدید
                    </button>
                 </div>
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <CampaignCard title="عیدانه ۱۴۰۳" code="EID1403" type="درصدی" value="۲۵٪" usage="۱۲۴/۵۰۰" status="فعال" />
                    <CampaignCard title="اولین سفارش" code="WELCOME" type="مبلغ ثابت" value="۵۰,۰۰۰" usage="۸۵۰/∞" status="فعال" />
                    <CampaignCard title="پایان فصل" code="OFF70" type="درصدی" value="۷۰٪" usage="۵۰۰/۵۰۰" status="پایان یافته" />
                 </div>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-4xl mx-auto"
              >
                 <div className="bg-white border border-slate-200 rounded-[40px] p-12 shadow-sm">
                    <h3 className="text-2xl font-black text-slate-800 mb-10">تنظیمات هسته سیستم</h3>
                    <form className="space-y-8">
                       <div className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-2">
                             <label className="text-xs font-black text-slate-400 uppercase mr-4">نام تجاری کافه</label>
                             <input type="text" defaultValue="کافه هایک" className="w-full h-16 bg-slate-50 border border-slate-100 rounded-2xl px-6 font-bold" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-xs font-black text-slate-400 uppercase mr-4">ارز سیستمی</label>
                             <select className="w-full h-16 bg-slate-50 border border-slate-100 rounded-2xl px-6 font-bold">
                                <option>تومان</option>
                                <option>ریال</option>
                             </select>
                          </div>
                          <div className="space-y-2 md:col-span-2">
                             <label className="text-xs font-black text-slate-400 uppercase mr-4">آدرس فیزیکی</label>
                             <input type="text" defaultValue="سعادت آباد، علامه جنوبی، نبش کوچه ۳۴" className="w-full h-16 bg-slate-50 border border-slate-100 rounded-2xl px-6 font-bold" />
                          </div>
                       </div>
                       <div className="flex items-center gap-4 p-6 bg-primary/5 rounded-3xl border border-primary/10">
                          <ShieldCheck className="text-primary" size={32} />
                          <div className="flex-1">
                             <p className="font-black text-slate-800 text-sm">احراز هویت دو مرحله‌ای</p>
                             <p className="text-xs text-slate-500 font-bold">امنیت پنل مدیریت در بالاترین سطح قرار دارد.</p>
                          </div>
                          <div className="w-12 h-6 bg-primary rounded-full relative">
                             <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full translate-x-6"></div>
                          </div>
                       </div>
                       <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg">بروزرسانی پیکربندی سیستم</button>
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

function AdminSidebarLink({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-4 px-6 py-4 rounded-2xl cursor-pointer transition-all duration-300 group ${
      active 
        ? "bg-primary text-white shadow-2xl shadow-primary/40 font-black scale-[1.02]" 
        : "text-slate-500 hover:bg-white/5 hover:text-white font-bold"
    }`}>
      <div className={`p-2 rounded-xl transition-colors ${active ? "bg-white/20" : "bg-slate-800 text-slate-400 group-hover:text-primary"}`}>
        {icon}
      </div>
      <span className="flex-1 text-sm tracking-tight">{label}</span>
      {active && <ChevronLeft size={16} className="opacity-60 transition-transform group-hover:translate-x-[-2px]" />}
    </div>
  );
}

function AdminStatCard({ title, value, icon, trend }: { title: string, value: string, icon: any, trend: string }) {
  return (
    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-200 hover:shadow-xl transition-all group overflow-hidden relative">
      <div className="absolute -bottom-6 -right-6 text-slate-100 group-hover:text-primary/5 transition-colors duration-500 group-hover:scale-150 rotate-12">
        {icon}
      </div>
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="w-14 h-14 bg-slate-50 rounded-[20px] flex items-center justify-center border border-slate-100 group-hover:bg-primary/5 transition-colors">
          {icon}
        </div>
        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 leading-none">{trend}</span>
      </div>
      <div className="relative z-10">
        <p className="text-xs font-black text-slate-400 mb-1 uppercase tracking-widest">{title}</p>
        <h3 className="text-3xl font-black text-slate-900 tracking-tighter italic">{value} <span className="text-sm font-bold text-slate-400">تومان</span></h3>
      </div>
    </div>
  );
}

function UserRow({ name, phone, level, balance, status }: any) {
  return (
    <tr className="hover:bg-indigo-50/30 transition-colors group">
      <td className="px-10 py-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-100 rounded-xl overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} alt={name} />
          </div>
          <span className="font-black text-slate-800">{name}</span>
        </div>
      </td>
      <td className="px-10 py-6 text-slate-500 font-mono text-sm font-bold">{phone}</td>
      <td className="px-10 py-6">
        <span className={`text-[10px] px-4 py-1.5 rounded-xl font-black uppercase tracking-wider ${
          level === 'طلایی' ? 'bg-orange-100 text-orange-600 border border-orange-200' : 
          level === 'نقره‌ای' ? 'bg-slate-200 text-slate-700 border border-slate-300' : 'bg-slate-100 text-slate-400 border border-slate-200'
        }`}>
          {level}
        </span>
      </td>
      <td className="px-10 py-6 font-black text-slate-900 italic">{balance}</td>
      <td className="px-10 py-6 text-right">
        <div className="flex items-center gap-2 justify-end">
          <div className={`w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]`} />
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">{status}</span>
        </div>
      </td>
    </tr>
  );
}

function CustomerRecord({ name, level, total, awards }: any) {
  return (
    <tr className="hover:bg-slate-50 transition-colors">
       <td className="px-10 py-6 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-slate-100 shadow-sm">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} alt={name} />
          </div>
          <span className="text-slate-900">{name}</span>
       </td>
       <td className="px-10 py-6">
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${
            level === 'طلایی' ? 'bg-indigo-100 text-indigo-600' : 
            level === 'نقره‌ای' ? 'bg-teal-100 text-teal-600' : 'bg-slate-100 text-slate-400'
          }`}>{level}</span>
       </td>
       <td className="px-10 py-6 text-slate-900 italic">{total} تومان</td>
       <td className="px-10 py-6 text-slate-400 font-mono tracking-tighter">{awards} هدیه</td>
       <td className="px-10 py-6">
          <div className="flex items-center gap-3">
             <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10"><Edit size={16} /></button>
             <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-100"><Trash2 size={16} /></button>
          </div>
       </td>
    </tr>
  );
}

function LevelRule({ name, threshold, color, discount, privilege }: any) {
  return (
    <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[28px] border border-slate-100 hover:bg-white hover:border-primary/20 hover:shadow-lg transition-all group">
       <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
          <Star size={24} fill="currentColor" />
       </div>
       <div className="flex-1">
          <div className="flex items-center gap-4 mb-1">
             <h4 className="text-lg font-black text-slate-800">{name}</h4>
             <span className="text-[10px] font-black text-primary uppercase">آستانه: {threshold} امتیاز</span>
          </div>
          <p className="text-xs text-slate-400 font-bold leading-relaxed">{discount} تخفیف ثابت + {privilege}</p>
       </div>
       <button className="px-6 py-3 bg-white text-slate-900 rounded-xl text-xs font-black border border-slate-200 group-hover:bg-slate-900 group-hover:text-white transition-all">ویرایش شرایط</button>
    </div>
  )
}

function CampaignCard({ title, code, type, value, usage, status }: any) {
  return (
    <div className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm relative group overflow-hidden">
       <div className={`absolute top-0 right-0 w-full h-1.5 ${status === 'فعال' ? 'bg-emerald-500' : 'bg-slate-200'}`} />
       <div className="flex items-center justify-between mb-8">
          <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:bg-primary/5 transition-all">
             <Ticket size={24} />
          </div>
          <span className={`text-[10px] font-black px-3 py-1 rounded-lg ${status === 'فعال' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>{status}</span>
       </div>
       <h3 className="text-xl font-black mb-1">{title}</h3>
       <p className="text-xs font-bold text-slate-400 mb-8">{type}: <span className="text-primary">{value}</span></p>
       <div className="flex items-center justify-between mb-8 p-3 bg-slate-50 border border-slate-100 rounded-xl">
          <span className="font-mono text-xs font-black tracking-widest">{code}</span>
          <button><MoreVertical size={16} className="text-slate-400" /></button>
       </div>
       <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-black text-slate-400">
             <span>استفاده شده</span>
             <span>{usage} بار</span>
          </div>
          <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
             <div className="bg-primary h-full w-[25%]" />
          </div>
       </div>
    </div>
  )
}

