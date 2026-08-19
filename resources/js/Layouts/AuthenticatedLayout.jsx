import React, { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutDashboard, 
    BookOpenCheck, 
    BarChart3, 
    User, 
    LogOut, 
    Menu, 
    X, 
    ChevronDown, 
    PanelLeftClose,
    PanelLeftOpen,
    Settings,
    Loader2
} from 'lucide-react';

export default function Authenticated({ header, children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Custom Logout Handler with Smooth Loading Screen
    const handleLogout = (e) => {
        e.preventDefault();
        setIsLoggingOut(true);

        // Maghihintay ng maikling delay para maging smooth ang animation bago i-submit ang POST request
        setTimeout(() => {
            router.post(route('logout'), {}, {
                onFinish: () => setIsLoggingOut(false),
            });
        }, 800);
    };

    const mainNavLinks = [
        {
            name: 'Dashboard',
            href: route('dashboard'),
            active: route().current('dashboard'),
            icon: LayoutDashboard,
            badge: null,
        },
        {
            name: 'Practice Quizzes',
            href: '#',
            active: false,
            icon: BookOpenCheck,
            badge: 'Soon',
        },
        {
            name: 'Analytics & Progress',
            href: '#',
            active: false,
            icon: BarChart3,
            badge: 'Soon',
        },
    ];

    const secondaryNavLinks = [
        {
            name: 'Profile Settings',
            href: route('profile.edit'),
            active: route().current('profile.edit'),
            icon: Settings,
        },
    ];

    return (
        <div className="h-screen w-screen bg-[#F8F9FA] text-black font-['Parkinsans',sans-serif] selection:bg-black selection:text-white flex overflow-hidden relative">
            
            {/* Full-Screen Logout Loading Overlay */}
            <AnimatePresence>
                {isLoggingOut && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-white/90 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-4"
                    >
                        <div className="relative flex items-center justify-center">
                            <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center font-extrabold text-xl shadow-lg">
                                jh
                            </div>
                            <Loader2 className="w-20 h-20 text-black animate-spin absolute -inset-3" />
                        </div>

                        <div className="text-center mt-2">
                            <h3 className="text-base font-bold text-black tracking-tight">
                                Logging you out...
                            </h3>
                            <p className="text-xs text-gray-400 mt-0.5">
                                Thank you for using JobHelper! Redirecting to login...
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Desktop Fixed Sidebar */}
            <motion.aside 
                animate={{ width: isSidebarOpen ? 260 : 80 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="hidden lg:flex flex-col border-r border-gray-200/80 bg-white h-screen z-30 shrink-0 shadow-[1px_0_10px_rgba(0,0,0,0.02)] overflow-x-hidden"
            >
                {/* Brand Logo & Toggle Header */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 shrink-0">
                    <Link href={route('dashboard')} className="flex items-center gap-3 overflow-hidden">
                        <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-extrabold text-sm shadow-sm shrink-0">
                            jh
                        </div>
                        {isSidebarOpen && (
                            <motion.span 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.15 }}
                                className="text-lg font-bold tracking-tight text-black truncate whitespace-nowrap"
                            >
                                jobhelper<span className="text-gray-400">.</span>
                            </motion.span>
                        )}
                    </Link>

                    <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-1.5 rounded-xl text-gray-400 hover:text-black hover:bg-gray-100/80 transition-colors shrink-0"
                        title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                    >
                        {isSidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
                    </button>
                </div>

                {/* Main Navigation Links */}
                <div className="flex-1 px-3 py-6 space-y-6 overflow-y-auto overflow-x-hidden">
                    <div>
                        {isSidebarOpen ? (
                            <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 truncate">
                                Main Menu
                            </p>
                        ) : (
                            <div className="w-8 mx-auto h-px bg-gray-100 my-2" />
                        )}
                        
                        <div className="space-y-1">
                            {mainNavLinks.map((link, idx) => {
                                const Icon = link.icon;
                                const isDisabled = !!link.badge;

                                return (
                                    <div key={idx} className="relative group">
                                        <Link
                                            href={isDisabled ? '#' : link.href}
                                            className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 ${
                                                link.active
                                                    ? 'bg-black text-white font-semibold shadow-sm'
                                                    : isDisabled
                                                    ? 'text-gray-300 cursor-not-allowed'
                                                    : 'text-gray-600 hover:text-black hover:bg-gray-100/70'
                                            } ${!isSidebarOpen ? 'justify-center' : ''}`}
                                        >
                                            <Icon className={`w-4 h-4 shrink-0 ${link.active ? 'text-white' : isDisabled ? 'text-gray-300' : 'text-gray-500 group-hover:text-black'}`} />
                                            
                                            {isSidebarOpen && (
                                                <div className="flex items-center justify-between w-full min-w-0">
                                                    <span className="truncate">{link.name}</span>
                                                    {link.badge && (
                                                        <span className="text-[9px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-400 font-semibold uppercase tracking-wider shrink-0">
                                                            {link.badge}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </Link>

                                        {!isSidebarOpen && (
                                            <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-gray-900 text-white text-[11px] font-medium rounded-lg shadow-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                                                {link.name} {link.badge && `(${link.badge})`}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        {isSidebarOpen ? (
                            <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 truncate">
                                Settings
                            </p>
                        ) : (
                            <div className="w-8 mx-auto h-px bg-gray-100 my-2" />
                        )}

                        <div className="space-y-1">
                            {secondaryNavLinks.map((link, idx) => {
                                const Icon = link.icon;
                                return (
                                    <div key={idx} className="relative group">
                                        <Link
                                            href={link.href}
                                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 ${
                                                link.active
                                                    ? 'bg-black text-white font-semibold shadow-sm'
                                                    : 'text-gray-600 hover:text-black hover:bg-gray-100/70'
                                            } ${!isSidebarOpen ? 'justify-center' : ''}`}
                                        >
                                            <Icon className={`w-4 h-4 shrink-0 ${link.active ? 'text-white' : 'text-gray-500 group-hover:text-black'}`} />
                                            {isSidebarOpen && <span className="truncate">{link.name}</span>}
                                        </Link>

                                        {!isSidebarOpen && (
                                            <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-gray-900 text-white text-[11px] font-medium rounded-lg shadow-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                                                {link.name}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Sidebar Footer User Card */}
                <div className="p-3 border-t border-gray-100 shrink-0">
                    <div className={`p-2 rounded-2xl bg-gray-50 border border-gray-100 ${!isSidebarOpen ? 'flex justify-center' : ''}`}>
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div className="relative shrink-0">
                                <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-bold text-xs shadow-xs">
                                    {auth.user.first_name[0]}
                                </div>
                                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>

                            {isSidebarOpen && (
                                <div className="overflow-hidden min-w-0 flex-1">
                                    <p className="text-xs font-bold text-black truncate">{auth.user.first_name} {auth.user.last_name}</p>
                                    <p className="text-[10px] text-gray-400 truncate">{auth.user.target_job}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.aside>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMobileSidebarOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileSidebarOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
                        />
                        <motion.aside 
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                            className="fixed top-0 left-0 bottom-0 w-64 bg-white z-50 flex flex-col border-r border-gray-200 lg:hidden"
                        >
                            <div className="h-16 flex items-center justify-between px-5 border-b border-gray-100">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
                                        jh
                                    </div>
                                    <span className="text-lg font-bold tracking-tight text-black">
                                        jobhelper<span className="text-gray-400">.</span>
                                    </span>
                                </div>
                                <button onClick={() => setIsMobileSidebarOpen(false)} className="p-1.5 rounded-lg text-gray-400 hover:text-black hover:bg-gray-100">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 px-4 py-6 space-y-4">
                                <div>
                                    <p className="px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Main Menu</p>
                                    <div className="space-y-1">
                                        {mainNavLinks.map((link, idx) => {
                                            const Icon = link.icon;
                                            return (
                                                <Link
                                                    key={idx}
                                                    href={link.badge ? '#' : link.href}
                                                    onClick={() => !link.badge && setIsMobileSidebarOpen(false)}
                                                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                                                        link.active
                                                            ? 'bg-black text-white'
                                                            : link.badge
                                                            ? 'text-gray-300 cursor-not-allowed'
                                                            : 'text-gray-700 hover:bg-gray-100'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Icon className="w-4 h-4" />
                                                        <span>{link.name}</span>
                                                    </div>
                                                    {link.badge && (
                                                        <span className="text-[9px] px-2 py-0.5 rounded bg-gray-100 text-gray-400">
                                                            {link.badge}
                                                        </span>
                                                    )}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 border-t border-gray-100">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Log Out
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Viewport */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
                
                {/* Top Header Navigation */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-200/80 sticky top-0 z-20 flex items-center justify-between px-4 sm:px-8 shrink-0">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setIsMobileSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-medium border border-gray-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                            {auth.user.target_job}
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                                className="flex items-center gap-2 text-xs font-semibold text-gray-700 hover:text-black py-1.5 px-2.5 rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
                                    {auth.user.first_name[0]}
                                </div>
                                <span className="hidden sm:inline">{auth.user.first_name}</span>
                                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                            </button>

                            <AnimatePresence>
                                {isProfileMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50"
                                    >
                                        <div className="px-4 py-2 border-b border-gray-100">
                                            <p className="text-xs font-bold text-black">{auth.user.first_name} {auth.user.last_name}</p>
                                            <p className="text-[11px] text-gray-400 truncate">{auth.user.email}</p>
                                        </div>

                                        <Link
                                            href={route('profile.edit')}
                                            className="flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                                        >
                                            <User className="w-3.5 h-3.5" />
                                            Profile Settings
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors text-left"
                                        >
                                            <LogOut className="w-3.5 h-3.5" />
                                            Log Out
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </header>

                {header && (
                    <div className="bg-white border-b border-gray-100 py-6 px-4 sm:px-8 shrink-0">
                        {header}
                    </div>
                )}

                <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
                    {children}
                </main>

                <footer className="py-6 text-center text-xs text-gray-400 bg-white border-t border-gray-100 mt-auto shrink-0">
                    &copy; {new Date().getFullYear()} JobHelper. Built for IT Fresh Graduates & Career Shifters.
                </footer>
            </div>
        </div>
    );
}