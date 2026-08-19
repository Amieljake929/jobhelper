import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Eye, 
    EyeOff, 
    Mail, 
    Lock, 
    ArrowRight, 
    CheckCircle2, 
    Sparkles,
    Loader2 
} from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            // Babaguhin natin ang default redirect behaviour para maipakita muna ang loading overlay
            onSuccess: (page) => {
                // 1. Lalabas LANG ang loading overlay kapag na-verify ng backend na VALID ang login
                setIsLoggingIn(true);

                // 2. Bigyan ng kaunting oras (hal. 1.2 seconds) para ma-enjoy ng user ang loading screen bago tuluyang pumasok sa Dashboard
                setTimeout(() => {
                    router.visit(route('dashboard'));
                }, 1200);
            },
            onError: () => {
                // Kapag MALI ang email/password, SIGURADONG FALSE ang loading state (walang lalabas na overlay)
                setIsLoggingIn(false);
            },
            onFinish: () => {
                reset('password');
            },
        });
    };

    return (
        <>
            <Head title="Log in - JobHelper" />

            {/* Full-Screen Login Loading Screen (LALABAS LANG KAPAG TAMA ANG CREDENTIALS) */}
            <AnimatePresence>
                {isLoggingIn && (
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
                                Authentication successful!
                            </h3>
                            <p className="text-xs text-gray-400 mt-0.5">
                                Welcome back! Redirecting to your dashboard...
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="min-h-screen bg-white text-black font-['Parkinsans',sans-serif] flex flex-col justify-between selection:bg-black selection:text-white">
                
                {/* Header Nav */}
                <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                    <Link href="/" className="text-2xl font-bold tracking-tight">
                        jobhelper<span className="text-gray-400">.</span>
                    </Link>
                    <div className="text-sm">
                        <span className="text-gray-500 mr-2">Don't have an account?</span>
                        <Link href={route('register')} className="font-semibold text-black underline hover:opacity-80 transition-opacity">
                            Register
                        </Link>
                    </div>
                </nav>

                {/* Main Content */}
                <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full max-w-4xl bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden grid lg:grid-cols-12"
                    >
                        {/* Left Side Panel (Branding) */}
                        <div className="lg:col-span-5 bg-black text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gray-800 rounded-full blur-3xl opacity-30 -mr-20 -mt-20 pointer-events-none"></div>

                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 text-xs text-gray-300 mb-8">
                                    <Sparkles className="w-3.5 h-3.5 text-white" />
                                    Welcome Back
                                </div>

                                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
                                    Continue your interview prep.
                                </h1>
                                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                                    Log in to access your dashboard, take tailored quizzes, and check your performance analytics.
                                </p>
                            </div>

                            <div className="space-y-4 text-xs text-gray-300 border-t border-gray-800 pt-8">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                                    <span>Pick up where you left off</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                                    <span>Track your score improvements</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Form Container */}
                        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
                            {status && (
                                <div className="mb-4 text-xs font-medium text-green-600 bg-green-50 p-3 rounded-xl border border-green-200">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight">Sign in to your account</h2>
                                    <p className="text-xs text-gray-500 mt-1">Please enter your registered credentials.</p>
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                            placeholder="juan@example.com"
                                            required
                                            autoFocus
                                        />
                                    </div>
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                {/* Password Field with Eye Toggle */}
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <label className="block text-xs font-semibold text-gray-700">Password</label>
                                        {canResetPassword && (
                                            <Link
                                                href={route('password.request')}
                                                className="text-xs text-gray-500 hover:text-black underline transition-colors"
                                            >
                                                Forgot password?
                                            </Link>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="w-full pl-9 pr-10 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                            placeholder="••••••••"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-3.5 text-gray-400 hover:text-black transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                                </div>

                                {/* Remember Me Checkbox */}
                                <div className="flex items-center">
                                    <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                                        <input
                                            type="checkbox"
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="rounded border-gray-300 text-black focus:ring-black w-4 h-4"
                                        />
                                        <span>Remember me on this device</span>
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing || isLoggingIn}
                                        className="w-full py-3.5 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition duration-200 shadow-md flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                                    >
                                        {processing ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Verifying credentials...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Sign In</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>

                {/* Footer */}
                <footer className="py-6 text-center text-xs text-gray-400 border-t border-gray-100">
                    &copy; {new Date().getFullYear()} JobHelper. All rights reserved.
                </footer>
            </div>
        </>
    );
}