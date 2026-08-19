import React, { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Eye, 
    EyeOff, 
    CheckCircle2, 
    ShieldCheck, 
    ArrowRight, 
    User, 
    Mail, 
    GraduationCap, 
    Briefcase, 
    Building2 
} from 'lucide-react';

export default function Register() {
    const { flash } = usePage().props;
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        middle_name: '',
        last_name: '',
        email: '',
        password: '',
        password_confirmation: '',
        user_status: '',
        course: '',
        target_job: '',
    });

    // Password Validation Rules
    const hasMinLength = data.password.length >= 8;
    const hasNumber = /\d/.test(data.password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(data.password);
    const hasUpperAndLower = /(?=.*[a-z])(?=.*[A-Z])/.test(data.password);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onSuccess: () => {
                reset();
                setIsSuccessModalOpen(true);
            },
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register - JobHelper" />

            <div className="min-h-screen bg-white text-black font-['Parkinsans',sans-serif] flex flex-col justify-between selection:bg-black selection:text-white">
                
                {/* Minimal Header Nav */}
                <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                    <Link href="/" className="text-2xl font-bold tracking-tight">
                        jobhelper<span className="text-gray-400">.</span>
                    </Link>
                    <div className="text-sm">
                        <span className="text-gray-500 mr-2">Already have an account?</span>
                        <Link href={route('login')} className="font-semibold text-black underline hover:opacity-80 transition-opacity">
                            Log in
                        </Link>
                    </div>
                </nav>

                {/* Main Content Layout */}
                <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full max-w-5xl bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden grid lg:grid-cols-12"
                    >
                        {/* Left Branding / Value Side Panel */}
                        <div className="lg:col-span-5 bg-black text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gray-800 rounded-full blur-3xl opacity-30 -mr-20 -mt-20 pointer-events-none"></div>

                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 text-xs text-gray-300 mb-8">
                                    <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                                    Step 1: Account Creation
                                </div>

                                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
                                    Start your career prep journey.
                                </h1>
                                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                                    Create your profile to access practice interview quizzes tailor-made for your target IT specialization.
                                </p>
                            </div>

                            <div className="space-y-4 text-xs text-gray-300 border-t border-gray-800 pt-8">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                                    <span>Personalized quizzes based on your target role</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                                    <span>Designed specifically for Fresh Graduates & Unemployed</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                                    <span>Track and measure your interview readiness</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Form Container */}
                        <div className="lg:col-span-7 p-8 sm:p-12">
                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight">Create your account</h2>
                                    <p className="text-xs text-gray-500 mt-1">Please fill in your details accurately.</p>
                                </div>

                                {/* First Name, Middle Name, Last Name */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">First Name</label>
                                        <div className="relative">
                                            <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                                            <input
                                                type="text"
                                                value={data.first_name}
                                                onChange={(e) => setData('first_name', e.target.value)}
                                                className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                                placeholder="Juan"
                                                required
                                            />
                                        </div>
                                        {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                            Middle Name <span className="text-gray-400 font-normal">(Opt)</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.middle_name}
                                            onChange={(e) => setData('middle_name', e.target.value)}
                                            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                            placeholder="Santos"
                                        />
                                        {errors.middle_name && <p className="text-red-500 text-xs mt-1">{errors.middle_name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name</label>
                                        <input
                                            type="text"
                                            value={data.last_name}
                                            onChange={(e) => setData('last_name', e.target.value)}
                                            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                            placeholder="Dela Cruz"
                                            required
                                        />
                                        {errors.last_name && <p className="text-red-500 text-xs mt-1">{errors.last_name}</p>}
                                    </div>
                                </div>

                                {/* Email Address */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                            placeholder="juan@example.com"
                                            required
                                        />
                                    </div>
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                {/* Status & Course Dropdowns */}
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Current Status</label>
                                        <div className="relative">
                                            <Building2 className="w-4 h-4 text-gray-400 absolute left-3 top-3 z-10 pointer-events-none" />
                                            <select
                                                value={data.user_status}
                                                onChange={(e) => setData('user_status', e.target.value)}
                                                className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all bg-white"
                                                required
                                            >
                                                <option value="">-- Select Status --</option>
                                                <option value="Fresh Graduate">Fresh Graduate</option>
                                                <option value="Unemployed">Unemployed / Job Seeker</option>
                                                <option value="Career Shifter">Career Shifter</option>
                                            </select>
                                        </div>
                                        {errors.user_status && <p className="text-red-500 text-xs mt-1">{errors.user_status}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Degree / Course</label>
                                        <div className="relative">
                                            <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3 top-3 z-10 pointer-events-none" />
                                            <select
                                                value={data.course}
                                                onChange={(e) => setData('course', e.target.value)}
                                                className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all bg-white"
                                                required
                                            >
                                                <option value="">-- Select Course --</option>
                                                <option value="BS Information Technology (BSIT)">BS Information Technology (BSIT)</option>
                                                <option value="BS Computer Science (BSCS)">BS Computer Science (BSCS)</option>
                                                <option value="BS Information Systems (BSIS)">BS Information Systems (BSIS)</option>
                                                <option value="BS Computer Engineering (BSCpE)">BS Computer Engineering (BSCpE)</option>
                                                <option value="Non-IT Degree / Self-Taught">Non-IT Degree / Self-Taught</option>
                                            </select>
                                        </div>
                                        {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course}</p>}
                                    </div>
                                </div>

                                {/* Target IT Job Dropdown */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">Target IT Job Role</label>
                                    <div className="relative">
                                        <Briefcase className="w-4 h-4 text-gray-400 absolute left-3 top-3 z-10 pointer-events-none" />
                                        <select
                                            value={data.target_job}
                                            onChange={(e) => setData('target_job', e.target.value)}
                                            className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all bg-white"
                                            required
                                        >
                                            <option value="">-- Select Target IT Job Role --</option>
                                            <option value="Software Developer">Software Developer / Engineer</option>
                                            <option value="Web Developer">Web Developer (Frontend / Backend / Fullstack)</option>
                                            <option value="Network Engineer">Network Engineer / Admin</option>
                                            <option value="IT Support">IT Support / Technical Staff</option>
                                            <option value="Data Analyst">Data Analyst</option>
                                            <option value="Cybersecurity Analyst">Cybersecurity Specialist</option>
                                            <option value="QA / Software Tester">QA / Software Tester</option>
                                        </select>
                                    </div>
                                    {errors.target_job && <p className="text-red-500 text-xs mt-1">{errors.target_job}</p>}
                                </div>

                                {/* Passwords */}
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {/* Password Field with Toggle Eye */}
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                value={data.password}
                                                onChange={(e) => setData('password', e.target.value)}
                                                className="w-full pl-3 pr-10 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                                placeholder="••••••••"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-3 text-gray-400 hover:text-black transition-colors"
                                            >
                                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Confirm Password Field with Toggle Eye */}
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm Password</label>
                                        <div className="relative">
                                            <input
                                                type={showConfirmPassword ? 'text' : 'password'}
                                                value={data.password_confirmation}
                                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                                className="w-full pl-3 pr-10 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
                                                placeholder="••••••••"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                className="absolute right-3 top-3 text-gray-400 hover:text-black transition-colors"
                                            >
                                                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Strong Password Requirements Indicator */}
                                {data.password && (
                                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs space-y-1">
                                        <div className="flex items-center gap-1.5 font-semibold text-gray-700 mb-1">
                                            <ShieldCheck className="w-4 h-4 text-black" /> Password Strength Checklist:
                                        </div>
                                        <div className="grid grid-cols-2 gap-1 text-[11px]">
                                            <span className={hasMinLength ? 'text-green-600 font-medium' : 'text-gray-400'}>
                                                {hasMinLength ? '✓' : '○'} At least 8 characters
                                            </span>
                                            <span className={hasUpperAndLower ? 'text-green-600 font-medium' : 'text-gray-400'}>
                                                {hasUpperAndLower ? '✓' : '○'} Uppercase & Lowercase
                                            </span>
                                            <span className={hasNumber ? 'text-green-600 font-medium' : 'text-gray-400'}>
                                                {hasNumber ? '✓' : '○'} At least 1 number
                                            </span>
                                            <span className={hasSpecialChar ? 'text-green-600 font-medium' : 'text-gray-400'}>
                                                {hasSpecialChar ? '✓' : '○'} Special character
                                            </span>
                                        </div>
                                    </motion.div>
                                )}

                                {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full py-3.5 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition duration-200 shadow-md flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                                    >
                                        {processing ? 'Creating Account...' : 'Complete Registration'}
                                        <ArrowRight className="w-4 h-4" />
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

            {/* Registration Success Modal */}
            <AnimatePresence>
                {isSuccessModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white max-w-sm w-full p-8 rounded-3xl text-center shadow-2xl border border-gray-100 font-['Parkinsans',sans-serif]"
                        >
                            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8" />
                            </div>

                            <h3 className="text-2xl font-bold tracking-tight mb-2 text-black">Account Created!</h3>
                            <p className="text-xs text-gray-500 leading-relaxed mb-6">
                                Your account has been registered successfully. Please log in with your credentials to start taking quizzes.
                            </p>

                            <Link
                                href={route('login')}
                                className="w-full inline-flex items-center justify-center py-3 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm"
                            >
                                Proceed to Login
                            </Link>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}