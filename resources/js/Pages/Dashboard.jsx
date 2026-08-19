import React, { useState, useEffect, useRef } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Sparkles, 
    ArrowRight, 
    Briefcase, 
    GraduationCap, 
    Target, 
    Award, 
    PlayCircle,
    CheckCircle2,
    Loader2
} from 'lucide-react';

export default function Dashboard() {
    const { auth, flash } = usePage().props;

    // Strict Guard Ref para masiguradong hindi tatakbo ng higit sa 1 beses per component lifecycle
    const hasTriggeredRef = useRef(false);

    // Titingnan kung tapos na ba o dismissed na sa session storage
    const isCompleted = sessionStorage.getItem('welcome_sequence_done') === 'true';

    // Tatakbo LANG kung may login flash AT hindi pa nagagawa ang sequence kailanman
    const shouldRunSequence = Boolean(flash?.login_success) && !isCompleted;

    const [isLoadingDashboard, setIsLoadingDashboard] = useState(shouldRunSequence);
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);

    useEffect(() => {
        // Tinitiyak na ISANG BESES LANG AANDAR AT HINDI NA UUULIT KAHIT MAG-RE-RENDER ANG INERTIA
        if (shouldRunSequence && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true; // Isara agad ang pinto para sa anumang susunod na re-render

            // Step 1: Loading screen muna
            const timer = setTimeout(() => {
                setIsLoadingDashboard(false);
                setShowWelcomeModal(true); // Step 2: Buksan ang Modal (1 beses lang)
            }, 1200);

            return () => clearTimeout(timer);
        }
    }, []); 

    // ETO LANG ANG MAG-SASA-RA AT MAG-MA-MARK NA DONE NA
    const handleContinueToDashboard = () => {
        sessionStorage.setItem('welcome_sequence_done', 'true'); // I-save na tapos na
        setShowWelcomeModal(false);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-black">
                            Welcome back, {auth.user.first_name}!
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5">Here is an overview of your interview preparation.</p>
                    </div>

                    <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-black text-white text-xs font-semibold rounded-xl hover:bg-gray-800 transition-colors self-start sm:self-auto shadow-sm">
                        <PlayCircle className="w-4 h-4" />
                        Start Practice Quiz
                    </button>
                </div>
            }
        >
            <Head title="Dashboard - JobHelper" />

            {/* FULL-SCREEN LOADING OVERLAY */}
            <AnimatePresence mode="wait">
                {isLoadingDashboard && (
                    <motion.div
                        key="single-loading-overlay"
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center gap-4"
                    >
                        <div className="relative flex items-center justify-center">
                            <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center font-extrabold text-xl shadow-lg">
                                jh
                            </div>
                            <Loader2 className="w-20 h-20 text-black animate-spin absolute -inset-3" />
                        </div>

                        <div className="text-center mt-2">
                            <h3 className="text-base font-bold text-black tracking-tight">
                                Authentication successful!
                            </h3>
                            <p className="text-xs text-gray-400 mt-0.5">
                                Welcome back! Preparing your dashboard...
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="space-y-6">
                {/* User Profile Overview Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-gray-100 rounded-xl text-black">
                            <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Current Status</p>
                            <p className="text-sm font-bold text-black mt-0.5">{auth.user.user_status}</p>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-gray-100 rounded-xl text-black">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Degree / Course</p>
                            <p className="text-sm font-bold text-black mt-0.5 truncate max-w-[180px]">{auth.user.course}</p>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-black text-white rounded-xl">
                            <Target className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Target Job Role</p>
                            <p className="text-sm font-bold text-black mt-0.5">{auth.user.target_job}</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 bg-black text-white rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[260px]">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gray-800 rounded-full blur-3xl opacity-40 -mr-20 -mt-20 pointer-events-none"></div>

                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gray-700 text-xs text-gray-300 mb-4">
                                <Sparkles className="w-3.5 h-3.5 text-white" /> Ready for evaluation?
                            </span>
                            <h3 className="text-2xl font-extrabold tracking-tight">
                                Recommended Quiz for {auth.user.target_job}
                            </h3>
                            <p className="text-xs text-gray-400 mt-2 max-w-lg leading-relaxed">
                                Test your technical knowledge and soft skills with questions tailored specifically for entry-level {auth.user.target_job} positions.
                            </p>
                        </div>

                        <div className="pt-6">
                            <button className="inline-flex items-center gap-2 px-5 py-3 bg-white text-black font-semibold text-xs rounded-xl hover:bg-gray-100 transition-all shadow-md">
                                Begin Assessment
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-sm font-bold text-black">Readiness Score</h4>
                                <Award className="w-4 h-4 text-gray-400" />
                            </div>

                            <div className="text-center py-6 border-y border-gray-100 my-2">
                                <span className="text-4xl font-extrabold text-black">0%</span>
                                <p className="text-xs text-gray-400 mt-1">No quizzes completed yet</p>
                            </div>
                        </div>

                        <p className="text-[11px] text-gray-400 text-center">
                            Complete your first practice quiz to generate your interview readiness score.
                        </p>
                    </div>
                </div>
            </div>

            {/* WELCOME BACK POP-OUT MODAL */}
            <AnimatePresence>
                {showWelcomeModal && (
                    <div 
                        key="single-welcome-modal"
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="bg-white max-w-md w-full p-8 rounded-3xl text-center shadow-2xl border border-gray-100 relative overflow-hidden"
                        >
                            <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl rotate-3 hover:rotate-0 transition-transform">
                                <Sparkles className="w-8 h-8 text-white animate-pulse" />
                            </div>

                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-3 border border-green-200">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Login Successful
                            </div>

                            <h3 className="text-2xl font-bold tracking-tight text-black mb-2">
                                Welcome back, {auth.user.first_name}!
                            </h3>
                            
                            <p className="text-xs text-gray-500 leading-relaxed mb-6">
                                Ready to sharpen your skills today? We've prepared practice sets specially designed for your target position as <span className="font-semibold text-black">{auth.user.target_job}</span>.
                            </p>

                            <button
                                type="button"
                                onClick={handleContinueToDashboard}
                                className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-all shadow-md active:scale-95 cursor-pointer"
                            >
                                Continue to Dashboard
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AuthenticatedLayout>
    );
}