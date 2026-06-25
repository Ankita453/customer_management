// import React, { useState, useEffect } from 'react';
// import { 
//   Search, 
//   LayoutDashboard, 
//   ShoppingCart, 
//   BarChart3, 
//   Users, 
//   Mail, 
//   Star, 
//   Settings, 
//   HelpCircle, 
//   Bell, 
//   Moon, 
//   Sun,
//   RotateCcw, 
//   Globe,
//   MoreVertical,
//   TrendingUp,
//   TrendingDown,
//   Briefcase,
//   PieChart,
//   ChevronRight,
//   Phone,
//   MessageSquare,
//   ChevronLeft,
//   X
// } from 'lucide-react';

// // --- Components ---

// const Card = ({ children, className = "" }) => (
//   <div className={`bg-card border border-border rounded-2xl p-6 transition-colors duration-200 ${className}`}>
//     {children}
//   </div>
// );

// const SidebarItem = ({ icon: Icon, label, active = false, hasSub = false, collapsed = false }) => (
//   <div className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all group relative ${
//     active 
//     ? 'bg-primary text-black font-semibold' 
//     : 'text-muted hover:bg-muted/10'
//   }`}>
//     <div className="flex items-center gap-3">
//       <div className="shrink-0">
//         <Icon size={20} />
//       </div>
//       {!collapsed && <span className="text-sm whitespace-nowrap overflow-hidden">{label}</span>}
//     </div>
//     {!collapsed && hasSub && !active && <ChevronRight size={14} />}
//     {collapsed && !active && (
//       <div className="absolute left-16 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
//         {label}
//       </div>
//     )}
//   </div>
// );

// const MetricCard = ({ title, value, change, trend, subtext, showProgress = false }) => (
//   <Card className="flex flex-col justify-between h-full">
//     <div className="flex flex-col gap-2">
//       <span className="text-muted text-sm">{title}</span>
//       <div className="flex flex-col">
//         <span className="text-2xl font-bold text-foreground">{value}</span>
//         <div className="flex items-center gap-2 mt-1">
//           <span className={`text-xs flex items-center font-medium ${trend === 'up' ? 'text-primary' : 'text-red-500'}`}>
//             {trend === 'up' ? <TrendingUp size={12} className="mr-1"/> : <TrendingDown size={12} className="mr-1"/>}
//             {change}
//           </span>
//           <span className="text-xs text-muted/60 font-medium">vs last {subtext}</span>
//         </div>
//       </div>
//     </div>
//     {showProgress && (
//       <div className="mt-4 pt-1">
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-xs font-semibold text-primary">71%</span>
//           <span className="text-xs font-semibold text-muted">Goal: $1,1M</span>
//         </div>
//         <div className="overflow-hidden h-1.5 rounded bg-muted/20">
//           <div style={{ width: "71%" }} className="h-full bg-primary shadow-[0_0_8px_rgba(204,255,0,0.4)]"></div>
//         </div>
//       </div>
//     )}
//   </Card>
// );

// const App = () => {
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [isNotifOpen, setIsNotifOpen] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(true);

//   // Apply theme to body
//   useEffect(() => {
//     if (isDarkMode) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   }, [isDarkMode]);

//   const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);
//   const toggleNotif = () => setIsNotifOpen(!isNotifOpen);

//   return (
//     <div className={`flex h-screen overflow-hidden font-sans transition-colors duration-300 ${
//       isDarkMode 
//       ? 'dark bg-[#0a0a0a] text-gray-200' 
//       : 'bg-gray-50 text-gray-900'
//     }`}>
      
//       <style>{`
//         :root {
//           --primary: #ccff00;
//           --bg: #f9fafb;
//           --card: #ffffff;
//           --border: #e5e7eb;
//           --muted: #6b7280;
//           --foreground: #111827;
//         }
//         .dark {
//           --bg: #0a0a0a;
//           --card: #161616;
//           --border: #262626;
//           --muted: #9ca3af;
//           --foreground: #ffffff;
//         }

//         /* Neon Thin Scrollbar */
//         ::-webkit-scrollbar {
//           width: 5px;
//           height: 5px;
//         }
//         ::-webkit-scrollbar-track {
//           background: var(--bg);
//         }
//         ::-webkit-scrollbar-thumb {
//           background: var(--border);
//           border-radius: 10px;
//         }
//         ::-webkit-scrollbar-thumb:hover {
//           background: var(--primary);
//           box-shadow: 0 0 10px var(--primary);
//         }

//         .bg-card { background-color: var(--card); }
//         .bg-bg { background-color: var(--bg); }
//         .bg-primary { background-color: var(--primary); }
//         .text-primary { color: var(--primary); }
//         .text-muted { color: var(--muted); }
//         .text-foreground { color: var(--foreground); }
//         .border-border { border-color: var(--border); }
//       `}</style>

//       {/* --- Sidebar --- */}
//       <aside className={`relative flex flex-col border-r border-border bg-card transition-all duration-300 ease-in-out z-30 ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}>
//         <div className="p-6 flex items-center justify-between">
//           <div className="flex items-center gap-3 overflow-hidden">
//             <div className="w-8 h-8 rounded-full bg-orange-400 shrink-0 overflow-hidden border border-border">
//                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Guy" alt="avatar" />
//             </div>
//             {!isSidebarCollapsed && <span className="font-bold text-foreground truncate">Guy Hawkins</span>}
//           </div>
//           <button 
//             onClick={toggleSidebar}
//             className="p-1.5 rounded-lg hover:bg-muted/10 text-muted transition-colors"
//           >
//             {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//           </button>
//         </div>

//         <div className="px-4 mb-6">
//           <div className="relative group">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-primary transition-colors" size={16} />
//             <input 
//               type="text" 
//               placeholder={isSidebarCollapsed ? "" : "Search..."}
//               className={`w-full bg-bg border border-border rounded-xl py-2 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all ${isSidebarCollapsed ? 'opacity-0' : 'opacity-100'}`}
//             />
//             {!isSidebarCollapsed && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted bg-card px-1.5 py-0.5 rounded border border-border">⌘K</span>}
//           </div>
//         </div>

//         <nav className="flex-1 px-4 space-y-6 overflow-y-auto no-scrollbar">
//           <div>
//             {!isSidebarCollapsed && <p className="text-[10px] uppercase tracking-widest text-muted mb-3 font-bold px-2">Dashboards</p>}
//             <div className="space-y-1">
//               <SidebarItem icon={LayoutDashboard} label="Overview" active collapsed={isSidebarCollapsed} />
//               <SidebarItem icon={ShoppingCart} label="eCommerce" hasSub collapsed={isSidebarCollapsed} />
//               <SidebarItem icon={BarChart3} label="Analytics" hasSub collapsed={isSidebarCollapsed} />
//               <SidebarItem icon={Users} label="Customers" hasSub collapsed={isSidebarCollapsed} />
//             </div>
//           </div>

//           <div>
//             {!isSidebarCollapsed && <p className="text-[10px] uppercase tracking-widest text-muted mb-3 font-bold px-2">Settings</p>}
//             <div className="space-y-1">
//               <SidebarItem icon={Mail} label="Messages" collapsed={isSidebarCollapsed} />
//               <SidebarItem icon={Star} label="Customer Reviews" collapsed={isSidebarCollapsed} />
//               <SidebarItem icon={Settings} label="Settings" collapsed={isSidebarCollapsed} />
//               <SidebarItem icon={HelpCircle} label="Help Centre" collapsed={isSidebarCollapsed} />
//             </div>
//           </div>
//         </nav>

//         <div className="p-6 border-t border-border mt-auto">
//           <div className="flex items-center gap-2 text-primary font-black italic tracking-tighter">
//             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-black font-black text-xs shrink-0 shadow-[0_0_15px_rgba(204,255,0,0.3)]">DW</div>
//             {!isSidebarCollapsed && <span className="text-foreground">DWISON</span>}
//           </div>
//         </div>
//       </aside>

//       {/* --- Main Area --- */}
//       <div className="flex-1 flex flex-col relative overflow-hidden bg-bg transition-colors duration-300">
        
//         {/* Header */}
//         <header className="h-20 border-b border-border flex items-center justify-between px-8 shrink-0 bg-card transition-colors duration-300 z-20">
//           <div className="flex items-center gap-3 text-sm font-medium">
//              <LayoutDashboard size={18} className="text-muted" />
//              <span className="text-muted">Dashboards</span>
//              <span className="text-muted/30">/</span>
//              <span className="text-foreground">Overview</span>
//           </div>
          
//           <div className="flex items-center gap-2">
//             <button 
//               onClick={() => setIsDarkMode(!isDarkMode)}
//               className="p-2.5 rounded-xl hover:bg-muted/10 text-muted transition-all"
//             >
//               {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
//             </button>
//             <button className="p-2.5 rounded-xl hover:bg-muted/10 text-muted transition-all">
//               <RotateCcw size={20} />
//             </button>
//             <button 
//               onClick={toggleNotif}
//               className={`p-2.5 rounded-xl transition-all relative ${isNotifOpen ? 'bg-primary/10 text-primary' : 'hover:bg-muted/10 text-muted'}`}
//             >
//               <Bell size={20} />
//               <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-card"></span>
//             </button>
//             <button className="p-2.5 rounded-xl hover:bg-muted/10 text-muted transition-all">
//               <Globe size={20} />
//             </button>
//           </div>
//         </header>

//         {/* Scrollable Content */}
//         <main className="flex-1 overflow-y-auto p-8 relative">
//           <div className="max-w-[1400px] mx-auto">
//             <div className="flex justify-between items-center mb-8">
//               <h1 className="text-4xl font-black text-foreground tracking-tight">Overview</h1>
//               <button className="bg-card border border-border px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:border-primary/50 transition-colors text-foreground">
//                 Today <ChevronRight size={16} className="rotate-90 text-muted" />
//               </button>
//             </div>

//             {/* Metrics Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//               <MetricCard title="Net revenue" value="$3,131,021" change="0.4%" trend="up" subtext="month" />
//               <MetricCard title="ARR" value="$1,511,121" change="32%" trend="up" subtext="quarter" />
//               <MetricCard title="Quarterly revenue goal" value="71%" change="" trend="up" subtext="quarter" showProgress />
//               <MetricCard title="New orders" value="18,221" change="11%" trend="up" subtext="quarter" />
//             </div>

//             {/* Middle Grid */}
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
//               <Card className="lg:col-span-8 flex flex-col gap-8">
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-xl font-bold text-foreground">Sales Overview</h3>
//                   <button className="p-1 hover:bg-muted/10 rounded-lg"><MoreVertical size={20} className="text-muted" /></button>
//                 </div>
                
//                 <div className="flex flex-col md:flex-row items-center gap-12">
//                   <div className="relative w-56 h-56 shrink-0">
//                     <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
//                       <circle cx="18" cy="18" r="16" fill="none" className="stroke-muted/10" strokeWidth="3.5" />
//                       <circle cx="18" cy="18" r="16" fill="none" className="stroke-primary" strokeWidth="3.5" strokeDasharray="75, 100" strokeLinecap="round" />
//                     </svg>
//                     <div className="absolute inset-0 flex flex-col items-center justify-center">
//                       <span className="text-4xl font-black text-foreground">102k</span>
//                       <span className="text-[10px] text-muted font-bold uppercase tracking-widest mt-1">Weekly Visits</span>
//                     </div>
//                   </div>

//                   <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
//                     <div className="flex items-center gap-4">
//                       <div className="p-3 bg-primary/10 rounded-2xl text-primary ring-1 ring-primary/20">
//                         <Briefcase size={24} />
//                       </div>
//                       <div>
//                         <p className="text-xs text-muted font-bold uppercase tracking-wider">Number of Sales</p>
//                         <p className="text-2xl font-bold text-foreground">$71,020</p>
//                       </div>
//                     </div>
//                     <div className="sm:col-span-2 grid grid-cols-2 gap-x-8 gap-y-4 pt-8 border-t border-border">
//                       <StatItem label="Electronic" value="$55,640" color="bg-foreground" />
//                       <StatItem label="Furniture" value="$11,420" color="bg-primary" />
//                       <StatItem label="Clothes" value="$1,840" color="bg-emerald-500" />
//                       <StatItem label="Shoes" value="$2,120" color="bg-amber-400" />
//                     </div>
//                   </div>
//                 </div>
//               </Card>

//               <div className="lg:col-span-4 flex flex-col gap-6">
//                 <div className="grid grid-cols-2 gap-6">
//                    <MiniMetric icon={Users} label="New customers" val="862" diff="-8%" diffColor="text-red-500" />
//                    <MiniMetric icon={BarChart3} label="Total profit" val="$25.6k" diff="+42%" diffColor="text-primary" />
//                 </div>
//                 <Card className="flex-1 bg-gradient-to-br from-card to-bg relative overflow-hidden flex flex-col">
//                   <div className="flex justify-between items-start mb-4">
//                     <div>
//                       <p className="text-xs text-muted font-bold uppercase">Total Profit:</p>
//                       <p className="text-sm text-muted font-medium mt-0.5">February, 2024</p>
//                       <p className="text-3xl font-black text-foreground mt-2 tracking-tight">$136,755.77</p>
//                     </div>
//                     <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_#ccff00]"></div>
//                   </div>
//                   <div className="mt-auto h-24 w-full">
//                     <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
//                       <path d="M0 35 Q 20 35, 40 25 T 60 15 T 80 10 T 100 5" fill="none" className="stroke-primary" strokeWidth="2.5" />
//                       <path d="M0 35 Q 20 35, 40 25 T 60 15 T 80 10 T 100 5 L 100 40 L 0 40 Z" fill="url(#grad)" opacity="0.15" />
//                       <defs>
//                         <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
//                           <stop offset="0%" stopColor="#ccff00" />
//                           <stop offset="100%" stopColor="transparent" />
//                         </linearGradient>
//                       </defs>
//                     </svg>
//                   </div>
//                 </Card>
//               </div>
//             </div>

//             {/* Bottom Grid */}
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
//               <Card className="lg:col-span-8 overflow-hidden">
//                 <div className="flex justify-between items-center mb-8 px-2">
//                   <h3 className="text-xl font-bold text-foreground tracking-tight">Customer list</h3>
//                   <button className="p-1 hover:bg-muted/10 rounded-lg"><MoreVertical size={20} className="text-muted" /></button>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left min-w-[500px]">
//                     <thead>
//                       <tr className="text-[11px] font-black uppercase text-muted tracking-widest border-b border-border">
//                         <th className="pb-5 px-2">Name <ChevronRight size={12} className="inline rotate-90 ml-1 opacity-50"/></th>
//                         <th className="pb-5">Deals <ChevronRight size={12} className="inline rotate-90 ml-1 opacity-50"/></th>
//                         <th className="pb-5">Total Value <ChevronRight size={12} className="inline rotate-90 ml-1 opacity-50"/></th>
//                       </tr>
//                     </thead>
//                     <tbody className="text-sm">
//                       <TableRow name="Danny Liu" mail="danny@gmail.com" deals="1,023" val="$37,431" s="Danny" />
//                       <TableRow name="Bella Deviant" mail="bella@gmail.com" deals="963" val="$30,423" s="Bella" />
//                       <TableRow name="Darrell Steward" mail="darrell@gmail.com" deals="842" val="$28,540" s="Darrell" />
//                     </tbody>
//                   </table>
//                 </div>
//               </Card>

//               <div className="lg:col-span-4">
//                 <div className="h-full bg-gradient-to-br from-[#1a4a2a] to-[#0a1a0a] rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between border border-primary/20 shadow-2xl">
//                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ccff00 1.5px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                   
//                    <div className="relative z-10">
//                      <div className="flex justify-between items-start mb-6">
//                         <div className="flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
//                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
//                            Premium
//                         </div>
//                         <MoreVertical size={20} className="text-white/40" />
//                      </div>
                     
//                      <div className="mb-8">
//                        <div className="flex items-baseline gap-2">
//                          <span className="text-6xl font-black text-white tracking-tighter">$30</span>
//                          <div className="text-[11px] font-bold text-white/50 leading-tight uppercase tracking-wider">
//                            <p>Per Month</p>
//                            <p>Per User</p>
//                          </div>
//                        </div>
//                        <p className="text-base text-white/80 mt-6 leading-relaxed font-medium">
//                          Scale your operations with advanced analytics and unlimited users.
//                        </p>
//                      </div>
//                    </div>

//                    <div className="relative z-10 flex gap-3">
//                      <button className="flex-1 bg-primary text-black font-black py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-[0_10px_30px_rgba(204,255,0,0.3)]">
//                        GET STARTED
//                      </button>
//                      <button className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-xl flex items-center justify-center text-primary border border-white/10 hover:bg-white/10 transition-colors">
//                        <Star size={24} />
//                      </button>
//                    </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </main>

//         {/* --- Floating Notification Sidebar --- */}
//         <div className={`fixed inset-y-0 right-0 w-85 bg-card border-l border-border shadow-2xl z-50 transform transition-transform duration-500 ease-in-out flex flex-col ${isNotifOpen ? 'translate-x-0' : 'translate-x-full'}`}>
//           <div className="p-6 flex items-center justify-between border-b border-border">
//             <h3 className="text-xl font-bold text-foreground">Activity & Alerts</h3>
//             <button 
//               onClick={toggleNotif}
//               className="p-2 hover:bg-muted/10 rounded-full text-muted transition-colors"
//             >
//               <X size={20} />
//             </button>
//           </div>

//           <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
//             <section>
//               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted mb-6">Notifications</h4>
//               <div className="space-y-6">
//                 <NotifItem icon={Users} text="56 New users registered." time="Just now" color="text-emerald-500" />
//                 <NotifItem icon={ShoppingCart} text="132 Orders placed." time="59 Minutes ago" color="text-primary" />
//                 <NotifItem icon={PieChart} text="Funds withdrawn." time="12 Hours ago" color="text-amber-500" />
//                 <NotifItem icon={Mail} text="5 Unread messages." time="Today, 11:59 PM" color="text-primary" />
//               </div>
//             </section>

//             <section>
//               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted mb-6">Recent Activity</h4>
//               <div className="space-y-6 relative">
//                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-border"></div>
//                  <ActivityItem user="Guy" action="Changed the theme." time="Just now" seed="Guy" />
//                  <ActivityItem user="Kate" action="Added 177 products." time="47m ago" seed="Kate" />
//                  <ActivityItem user="Daniel" action="Archived 11 products." time="1d ago" seed="Daniel" />
//               </div>
//             </section>

//             <section>
//               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted mb-6">Managers</h4>
//               <div className="space-y-3">
//                  <ContactItem name="Daniel Craig" seed="James" />
//                  <ContactItem name="Kate Morrison" seed="Kate" />
//                  <ContactItem name="Nataniel Donovan" seed="Nate" active />
//                  <ContactItem name="Elisabeth Wayne" seed="Lisa" />
//               </div>
//             </section>
//           </div>
//         </div>

//         {/* Overlay when sidebar is open */}
//         {isNotifOpen && (
//           <div 
//             className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" 
//             onClick={() => setIsNotifOpen(false)}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// // --- Helper UI Components ---

// const StatItem = ({ label, value, color }) => (
//   <div>
//     <div className="flex items-center gap-2 mb-1.5">
//       <div className={`w-2.5 h-2.5 rounded-full ${color} shadow-sm`}></div>
//       <span className="text-[11px] font-bold text-muted uppercase tracking-wider">{label}</span>
//     </div>
//     <span className="text-base font-bold text-foreground">{value}</span>
//   </div>
// );

// const MiniMetric = ({ icon: Icon, label, val, diff, diffColor }) => (
//   <Card className="flex flex-col items-start gap-3 !p-4">
//     <div className="p-2 bg-primary/10 rounded-xl text-primary ring-1 ring-primary/20">
//       <Icon size={18} />
//     </div>
//     <div>
//       <p className="text-[10px] text-muted font-bold uppercase tracking-tight">{label}</p>
//       <div className="flex items-baseline gap-2">
//         <span className="text-xl font-bold text-foreground">{val}</span>
//         <span className={`text-[10px] font-bold ${diffColor}`}>{diff}</span>
//       </div>
//     </div>
//   </Card>
// );

// const TableRow = ({ name, mail, deals, val, s }) => (
//   <tr className="group border-b border-border last:border-0 hover:bg-muted/5 transition-colors">
//     <td className="py-5 px-2">
//       <div className="flex items-center gap-3">
//         <img className="w-9 h-9 rounded-full bg-bg border border-border" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s}`} alt="" />
//         <div>
//           <p className="font-bold text-foreground">{name}</p>
//           <p className="text-xs text-muted">{mail}</p>
//         </div>
//       </div>
//     </td>
//     <td className="py-5 font-semibold text-muted">{deals}</td>
//     <td className="py-5 font-bold text-foreground">{val}</td>
//   </tr>
// );

// const NotifItem = ({ icon: Icon, text, time, color }) => (
//   <div className="flex gap-4 group cursor-pointer">
//     <div className={`w-10 h-10 rounded-2xl bg-card border border-border flex items-center justify-center shrink-0 ${color} shadow-sm group-hover:scale-110 transition-transform`}>
//       <Icon size={18} />
//     </div>
//     <div>
//       <p className="text-sm font-semibold text-foreground leading-snug">{text}</p>
//       <p className="text-[11px] font-medium text-muted mt-1 uppercase tracking-wider">{time}</p>
//     </div>
//   </div>
// );

// const ActivityItem = ({ user, action, time, seed }) => (
//   <div className="flex gap-4 relative z-10">
//     <img className="w-9 h-9 rounded-full bg-card border-2 border-border shadow-sm" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`} alt="" />
//     <div>
//       <p className="text-sm font-medium text-foreground"><span className="font-bold">{user}</span> {action}</p>
//       <p className="text-[11px] font-bold text-muted mt-1 uppercase tracking-tight">{time}</p>
//     </div>
//   </div>
// );

// const ContactItem = ({ name, seed, active = false }) => (
//   <div className={`flex items-center justify-between p-3 rounded-xl transition-all group cursor-pointer ${
//     active 
//     ? 'bg-primary text-black font-bold shadow-[0_10px_20px_rgba(204,255,0,0.1)]' 
//     : 'hover:bg-muted/10 text-foreground'
//   }`}>
//     <div className="flex items-center gap-3">
//        <img className="w-8 h-8 rounded-full bg-card border border-border" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`} alt="" />
//        <span className="text-sm font-semibold">{name}</span>
//     </div>
//     {active ? (
//       <div className="flex gap-2">
//         <Mail size={16} />
//         <Phone size={16} />
//       </div>
//     ) : (
//       <MoreVertical size={16} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
//     )}
//   </div>
// );

// export default App;


//------------------------------------------------//
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, CreditCard, Settings, HelpCircle, LogOut, Bell, Search, Plus, 
  TrendingUp, TrendingDown, ArrowUpRight, History, PieChart, ShieldCheck, User, 
  CheckCircle2, AlertCircle, FileText, LifeBuoy, Key, Users, FolderOpen, 
  ChevronRight, Download, MoreVertical, Trash2, Mail, Lock, Eye, EyeOff,
  Clock, Filter, ExternalLink, Globe, Moon, Sun, Smartphone, Calendar, Activity,
  Copy, Check, Badge 
} from 'lucide-react';

// --- Theme Constants ---
const COLORS = {
  primary: '#7C5CFC',
  bg: '#F8F7FF',
  surface: '#FFFFFF',
  textMain: '#1A1D1F',
  textMuted: '#6F767E',
};

// --- Mock Data ---
const INITIAL_DATA = {
  user: {
    name: "Adaline Lively",
    email: "adaline.l@gmail.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    role: "Owner",
  },
  subscription: {
    plan: "Pro Enterprise",
    price: "$49/mo",
    status: "Active",
    nextBilling: "Oct 24, 2024",
  },
  usage: [
    { label: 'API Requests', current: 84200, limit: 100000, unit: 'req', color: 'bg-purple-500' },
    { label: 'Cloud Storage', current: 4.2, limit: 10, unit: 'GB', color: 'bg-blue-500' },
    { label: 'Bandwidth', current: 120, limit: 500, unit: 'GB', color: 'bg-indigo-500' },
    { label: 'Team Members', current: 8, limit: 15, unit: 'seats', color: 'bg-emerald-500' },
  ],
  invoices: [
    { id: "INV-2024-001", date: "Sep 24, 2024", amount: "$49.00", status: "Paid" },
    { id: "INV-2024-002", date: "Aug 24, 2024", amount: "$49.00", status: "Paid" },
    { id: "INV-2024-003", date: "Jul 24, 2024", amount: "$49.00", status: "Paid" },
  ],
  apiKeys: [
    { id: 1, name: "Production Key", key: "pk_live_f7a2s8d9f0g1h2j3k4l5", created: "2 days ago", lastUsed: "10 mins ago" },
    { id: 2, name: "Staging/Test", key: "pk_test_m9n8b7v6c5x4z3a2s1d0", created: "1 month ago", lastUsed: "Yesterday" },
  ],
  team: [
    { name: "Adaline Lively", email: "adaline.l@gmail.com", role: "Owner", status: "Active" },
    { name: "Marcus Finn", email: "m.finn@company.com", role: "Admin", status: "Active" },
    { name: "Sarah Chen", email: "schen@company.com", role: "Developer", status: "Active" },
    { name: "David Miller", email: "miller.d@company.com", role: "Viewer", status: "Offline" },
  ],
  performanceData: [55, 62, 48, 70, 85, 66, 75, 90, 80, 85, 70, 75]
};

// --- Reusable Components ---

const Button = ({ children, variant = 'primary', icon: Icon, className = '', ...props }) => {
  const variants = {
    primary: `bg-[#7C5CFC] text-white hover:bg-[#6b4ae0] shadow-sm`,
    secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
    ghost: 'text-gray-500 hover:bg-gray-100',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100'
  };
  return (
    <button className={`flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all active:scale-95 ${variants[variant]} ${className}`} {...props}>
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

const Card = ({ children, title, subtitle, action, className = "" }) => (
  <div className={`bg-white p-8 rounded-3xl border border-gray-100 ${className}`}>
    {(title || action) && (
      <div className="flex justify-between items-center mb-8">
        <div>
          {title && <h3 className="font-bold text-lg text-gray-900">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
    )}
    {children}
  </div>
);

// --- View Modules ---

const DashboardView = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Account Balance" value="$12,840.50" change="+14.2%" trend="up" />
      <StatCard title="Active Projects" value="12" change="+2" trend="up" />
      <StatCard title="API Requests" value="84.2k" change="-4.1%" trend="down" />
      <StatCard title="Support Tickets" value="1 Open" change="0" trend="neutral" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card title="System Performance" action={
          <select className="bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold p-2 outline-none cursor-pointer">
            <option>Last 12 Hours</option>
            <option>Last 24 Hours</option>
          </select>
        }>
          <div className="h-[220px] flex items-end justify-between gap-3">
            {INITIAL_DATA.performanceData.map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {h}% CPU
                </div>
                <div className="w-full bg-purple-50 rounded-t-lg group-hover:bg-purple-100 transition-all duration-300" style={{ height: `${h}%` }}>
                  <div className="w-full bg-[#7C5CFC] rounded-t-lg opacity-40" style={{ height: '20%', marginTop: '80%' }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-medium text-gray-400">
            <span>12:00 PM</span><span>03:00 PM</span><span>06:00 PM</span><span>09:00 PM</span><span>Now</span>
          </div>
        </Card>
      </div>
      <Card title="Subscription Status">
        <div className="p-5 bg-purple-50 rounded-2xl mb-6">
          <p className="text-xs font-semibold text-purple-600 mb-1">Current Plan</p>
          <p className="text-xl font-bold text-gray-900">Enterprise Pro</p>
          <p className="text-sm text-gray-500 mt-2">Billed monthly • $49</p>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-gray-500">Storage usage</span>
            <span className="text-gray-900">4.2GB / 10GB</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#7C5CFC] transition-all duration-1000" style={{ width: '42%' }}></div>
          </div>
        </div>
        <Button className="w-full mt-10">Upgrade Plan</Button>
      </Card>
    </div>
  </div>
);

const UsageView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {INITIAL_DATA.usage.map((u, i) => (
        <Card key={i}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{u.label}</p>
              <h4 className="text-2xl font-bold text-gray-900">{u.current.toLocaleString()} <span className="text-sm font-medium text-gray-400">{u.unit}</span></h4>
            </div>
            <div className={`p-3 rounded-2xl ${u.color.replace('bg-', 'bg-opacity-10 text-')}`}>
              <Activity size={20} />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-gray-400">
              <span>{Math.round((u.current/u.limit)*100)}% of limit</span>
              <span>{u.limit.toLocaleString()} {u.unit} limit</span>
            </div>
            <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
              <div className={`h-full ${u.color} rounded-full`} style={{ width: `${(u.current/u.limit)*100}%` }}></div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const BillingView = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
    <Card title="Payment Methods" action={<Button variant="secondary" icon={Plus}>Add New</Button>}>
      <div className="flex items-center gap-4 p-4 border border-purple-100 bg-purple-50/50 rounded-2xl">
        <div className="w-12 h-8 bg-gray-900 rounded flex items-center justify-center text-white text-[10px] font-bold">VISA</div>
        <div className="flex-1">
          <p className="text-sm font-bold">Visa ending in 4242</p>
          <p className="text-xs text-gray-500">Expiry 12/26 • Default</p>
        </div>
        <Badge variant="purple">Primary</Badge>
      </div>
    </Card>
    <Card title="Billing History">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-gray-100">
              <th className="pb-4 text-xs font-semibold text-gray-400">Invoice ID</th>
              <th className="pb-4 text-xs font-semibold text-gray-400">Date</th>
              <th className="pb-4 text-xs font-semibold text-gray-400">Amount</th>
              <th className="pb-4 text-xs font-semibold text-gray-400">Status</th>
              <th className="pb-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {INITIAL_DATA.invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="py-4 text-sm font-medium">{inv.id}</td>
                <td className="py-4 text-sm text-gray-500">{inv.date}</td>
                <td className="py-4 text-sm font-bold">{inv.amount}</td>
                <td className="py-4 text-sm"><Badge variant="success">{inv.status}</Badge></td>
                <td className="py-4 text-right"><button className="text-gray-400 hover:text-purple-600"><Download size={16}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

const TeamView = () => (
  <Card title="Team Members" action={<Button icon={Plus}>Invite User</Button>} subtitle="Manage your team and their permissions">
    <div className="space-y-4">
      {INITIAL_DATA.team.map((member, i) => (
        <div key={i} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors border border-transparent hover:border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-600">
              {member.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold">{member.name}</p>
              <p className="text-xs text-gray-500">{member.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs font-bold">{member.role}</p>
              <p className={`text-[10px] font-medium ${member.status === 'Active' ? 'text-green-500' : 'text-gray-400'}`}>{member.status}</p>
            </div>
            <button className="p-2 text-gray-400 hover:text-red-500"><MoreVertical size={16}/></button>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const DeveloperView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
    <Card title="API Keys" action={<Button icon={Plus}>Create Key</Button>} subtitle="Use these keys to authenticate your API requests">
      <div className="space-y-4">
        {INITIAL_DATA.apiKeys.map((k) => (
          <div key={k.id} className="p-5 border border-gray-100 rounded-2xl space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold">{k.name}</h4>
              <button className="text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
              <code className="text-xs flex-1 font-mono text-gray-600">{k.key}</code>
              <button className="p-1.5 hover:bg-white rounded-lg transition-colors"><Copy size={14} className="text-gray-400"/></button>
            </div>
            <div className="flex gap-4 text-[10px] font-semibold text-gray-400">
              <span>Created {k.created}</span>
              <span>Last used {k.lastUsed}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const SupportView = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
    <Card title="Contact Support">
      <div className="space-y-4">
        <p className="text-sm text-gray-500 mb-6">Our team typically responds within 2 hours during business hours.</p>
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400">Subject</label>
          <input className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl text-sm" placeholder="How can we help?" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400">Message</label>
          <textarea className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl text-sm h-32" placeholder="Describe your issue..."></textarea>
        </div>
        <Button className="w-full">Send Message</Button>
      </div>
    </Card>
    <div className="space-y-6">
      <Card title="Help Center">
        <div className="space-y-3">
          {['Getting Started Guide', 'API Documentation', 'Billing FAQ', 'Community Forum'].map(item => (
            <button key={item} className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl text-sm font-medium transition-colors">
              {item} <ChevronRight size={16} className="text-gray-300"/>
            </button>
          ))}
        </div>
      </Card>
      <div className="bg-[#7C5CFC] p-8 rounded-3xl text-white">
        <h4 className="font-bold mb-2">Pro Support</h4>
        <p className="text-sm opacity-80 mb-6">As a Pro user, you have access to priority chat support.</p>
        <Button variant="secondary" className="w-full border-none">Chat with Expert</Button>
      </div>
    </div>
  </div>
);

const SettingsView = () => (
  <div className="max-w-5xl animate-in fade-in slide-in-from-bottom-2 duration-300">
    <Card title="General Settings">
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-6 border-b border-gray-50">
          <div>
            <p className="text-sm font-bold">Email Notifications</p>
            <p className="text-xs text-gray-500">Get updates about your activity and team</p>
          </div>
          <div className="w-10 h-5 bg-purple-500 rounded-full relative"><div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div></div>
        </div>
        <div className="flex items-center justify-between pb-6 border-b border-gray-50">
          <div>
            <p className="text-sm font-bold">Two-Factor Authentication</p>
            <p className="text-xs text-gray-500">Add an extra layer of security</p>
          </div>
          <Button variant="secondary" size="sm">Enable</Button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold">Maintenance Mode</p>
            <p className="text-xs text-gray-500">Temporarily disable public access</p>
          </div>
          <div className="w-10 h-5 bg-gray-200 rounded-full relative"><div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div></div>
        </div>
      </div>
    </Card>
  </div>
);

const AuthView = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="fixed inset-0 bg-[#F8F7FF] z-[100] flex items-center justify-center p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-xl p-8 md:p-12 space-y-8 my-auto">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#7C5CFC] rounded-2xl flex items-center justify-center mb-6">
            <div className="w-5 h-5 border-[3px] border-white rounded-full"></div>
          </div>
          <h2 className="text-2xl font-bold">{isLogin ? 'Welcome back' : 'Create account'}</h2>
          <p className="text-sm text-gray-500 mt-2">{isLogin ? 'Enter your credentials to continue' : 'Join FinSet to manage your infrastructure'}</p>
        </div>

        <div className="space-y-5">
          {!isLogin && (
             <div className="space-y-1.5">
               <label className="text-xs font-semibold text-gray-500 ml-1">Full name</label>
               <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-100 outline-none transition-all" />
             </div>
          )}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500 ml-1">Email address</label>
            <input type="email" placeholder="name@company.com" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-100 outline-none transition-all" />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-semibold text-gray-500">Password</label>
              {isLogin && <button className="text-[11px] font-semibold text-[#7C5CFC] hover:text-purple-800">Forgot password?</button>}
            </div>
            <div className="relative">
              <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-100 outline-none transition-all" />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-500"><Eye size={16}/></button>
            </div>
          </div>
        </div>

        <Button className="w-full py-3.5 text-base" onClick={onLogin}>{isLogin ? 'Login to dashboard' : 'Get started'}</Button>


        <p className="text-center text-sm text-gray-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button onClick={() => setIsLogin(!isLogin)} className="ml-1 text-[#7C5CFC] font-semibold hover:underline">
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

// --- Helpers ---

const StatCard = ({ title, value, change, trend }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 group hover:border-purple-200 transition-all cursor-default">
    <div className="flex justify-between items-start mb-4">
      <p className="text-gray-400 text-[11px] font-semibold uppercase">{title}</p>
      <div className="p-2 rounded-xl bg-gray-50 text-gray-400 group-hover:text-purple-500 transition-colors">
        <ArrowUpRight size={14} />
      </div>
    </div>
    <h2 className="text-2xl font-bold text-[#1A1D1F] mb-4">{value}</h2>
    <div className="flex items-center gap-2">
      <span className={`flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-lg ${trend === 'up' ? 'bg-green-50 text-green-600' : trend === 'down' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-500'}`}>
        {trend === 'up' ? '▲ ' : trend === 'down' ? '▼ ' : '• '} {change}
      </span>
      <span className="text-[10px] text-gray-400 font-medium">this month</span>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (!isAuthenticated) {
    return <AuthView onLogin={() => setIsAuthenticated(true)} />;
  }

  const menuItems = [
    { id: 'Dashboard', icon: LayoutDashboard, label: 'Overview' },
    { id: 'Billing', icon: CreditCard, label: 'Billing & plans' },
    { id: 'Usage', icon: PieChart, label: 'Usage metrics' },
    { id: 'Team', icon: Users, label: 'Team members' },
    { id: 'Developer', icon: Key, label: 'API keys' },
    { id: 'Support', icon: LifeBuoy, label: 'Support' },
    { id: 'Settings', icon: Settings, label: 'Settings' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard': return <DashboardView />;
      case 'Usage': return <UsageView />;
      case 'Billing': return <BillingView />;
      case 'Team': return <TeamView />;
      case 'Developer': return <DeveloperView />;
      case 'Support': return <SupportView />;
      case 'Settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8F7FF] font-sans text-[#1A1D1F] overflow-hidden">
      <aside className={`h-full bg-white border-r border-gray-100 transition-all duration-300 flex-shrink-0 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex flex-col h-full p-5">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="flex-shrink-0 w-10 h-10 bg-[#7C5CFC] rounded-xl flex items-center justify-center">
              <div className="w-4 h-4 border-[3px] border-white rounded-full"></div>
            </div>
            {isSidebarOpen && <h1 className="text-xl font-bold tracking-tight">FinSet</h1>}
          </div>

          <nav className="flex-1 space-y-1.5">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-3.5 py-3 rounded-xl transition-all group ${
                  activeTab === item.id 
                    ? 'bg-[#7C5CFC] text-white shadow-md' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-[#7C5CFC]'
                }`}
              >
                <item.icon size={20} className={activeTab === item.id ? 'text-white' : ''} />
                {isSidebarOpen && <span className="font-semibold text-sm">{item.label}</span>}
              </button>
            ))}
          </nav>

          <button 
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-4 px-3.5 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all mt-6 pt-6 border-t border-gray-50"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-semibold text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 flex-shrink-0 flex items-center justify-between px-8 bg-[#F8F7FF]">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
              <LayoutDashboard size={18} className="text-gray-500" />
            </button>
            <h2 className="text-lg font-bold text-gray-900">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100">
              <Search size={16} className="text-gray-400" />
              <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-xs font-medium w-32" />
            </div>
            <button className="relative p-2.5 bg-white border border-gray-100 rounded-xl hover:bg-gray-50">
              <Bell size={18} className="text-gray-500" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-3 py-1 border-l border-gray-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold leading-tight">Adaline L.</p>
                <p className="text-[10px] text-gray-400 font-semibold">Pro Plan</p>
              </div>
              <img src={INITIAL_DATA.user.avatar} className="w-9 h-9 rounded-xl object-cover ring-2 ring-white" alt="Avatar" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 max-w-7xl mx-auto w-full">
          <div className="pb-20">
            {renderContent()}
          </div>
        </main>
      </div>

      <button className="fixed bottom-8 right-8 w-14 h-14 bg-[#7C5CFC] text-white rounded-2xl shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 group">
        <Plus size={24} className="group-hover:rotate-90 transition-transform" />
      </button>
    </div>
  );
}