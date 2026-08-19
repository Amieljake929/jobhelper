import React from 'react';
import { Link, Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    ArrowRight, 
    Code2, 
    Network, 
    Database, 
    ShieldAlert, 
    Monitor, 
    UserCheck, 
    Target, 
    BrainCircuit, 
    TrendingUp 
} from 'lucide-react';

export default function Welcome({ auth }) {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.2 } }
    };

    const roles = [
        { title: 'Software Developer', icon: Code2, desc: 'OOP, Data Structures, Git, System Design basics.' },
        { title: 'Web Developer', icon: Monitor, desc: 'HTML/CSS, JavaScript, React, APIs, Database fundamentals.' },
        { title: 'Network Engineer', icon: Network, desc: 'IP Subnetting, OSI Model, Cisco, Routing & Switching.' },
        { title: 'Data Analyst', icon: Database, desc: 'SQL Queries, Excel, Basic Python, Data Visualization.' },
        { title: 'Cybersecurity Analyst', icon: ShieldAlert, desc: 'Network Security, Vulnerability Scanning, Security Protocols.' },
        { title: 'IT Support / Staff', icon: UserCheck, desc: 'Hardware Troubleshooting, OS Configuration, Technical Support.' }
    ];

    return (
        <>
            <Head title="JobHelper - Master Your IT Interview" />
            <div className="min-h-screen bg-white text-black flex flex-col justify-between selection:bg-black selection:text-white font-['Parkinsans',sans-serif]">
                
                {/* Navbar */}
                <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold tracking-tight">
                        jobhelper<span className="text-gray-400">.</span>
                    </motion.div>
                    
                    <div className="space-x-4">
                        {auth.user ? (
                            <Link href={route('dashboard')} className="px-5 py-2.5 rounded-full border border-black font-medium hover:bg-black hover:text-white transition-all duration-300">
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href={route('login')} className="px-5 py-2.5 font-medium hover:opacity-70 transition-opacity">
                                    Log in
                                </Link>
                                <Link href={route('register')} className="px-5 py-2.5 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-300 shadow-sm">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Hero Section */}
                <motion.main 
                    initial="hidden" 
                    animate="visible" 
                    variants={stagger}
                    className="max-w-4xl mx-auto px-6 py-24 text-center flex-1 flex flex-col justify-center items-center"
                >
                    <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
                        Built for Fresh Grads & Job Seekers
                    </motion.div>

                    <motion.h1 variants={fadeIn} className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight">
                        Ace your IT interviews <br /> with confidence.
                    </motion.h1>

                    <motion.p variants={fadeIn} className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl leading-relaxed">
                        Practice real-world technical quizzes tailored specifically to your target IT role. From Web Dev to Data Analytics.
                    </motion.p>

                    <motion.div variants={fadeIn} className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <Link href={route('register')} className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white font-medium rounded-full hover:scale-105 transition-transform duration-200 shadow-lg">
                            Start Practicing Now <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </motion.main>

                {/* SECTION 1: How It Works */}
                <section className="py-20 border-t border-gray-100 bg-gray-50/50">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Workflow</h2>
                            <p className="text-3xl font-bold tracking-tight">How JobHelper Works</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold mb-6">1</div>
                                <h3 className="text-xl font-bold mb-2">Select Your Target Role</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">Choose the specific IT career path you want to apply for upon registration.</p>
                            </motion.div>

                            <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold mb-6">2</div>
                                <h3 className="text-xl font-bold mb-2">Take Role-Specific Quizzes</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">Answer practical technical interview questions crafted for your chosen field.</p>
                            </motion.div>

                            <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold mb-6">3</div>
                                <h3 className="text-xl font-bold mb-2">Identify & Improve Gaps</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">Track your scores and focus on topics you need to strengthen before actual interviews.</p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2: Target IT Tracks */}
                <section className="py-20 border-t border-gray-100">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Specializations</h2>
                            <p className="text-3xl font-bold tracking-tight">Tailored for Every IT Career Path</p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {roles.map((role, idx) => {
                                const IconComponent = role.icon;
                                return (
                                    <motion.div 
                                        key={idx}
                                        whileHover={{ borderColor: '#000000' }}
                                        className="p-6 rounded-2xl border border-gray-200 transition-colors duration-300"
                                    >
                                        <IconComponent className="w-8 h-8 text-black mb-4" />
                                        <h3 className="font-bold text-lg mb-2">{role.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{role.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* SECTION 3: Why JobHelper */}
                <section className="py-20 border-t border-gray-100 bg-black text-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Built for Success</h2>
                            <p className="text-3xl font-bold tracking-tight">Why Fresh Graduates Choose Us</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="p-6">
                                <Target className="w-8 h-8 text-white mb-4" />
                                <h3 className="text-lg font-bold mb-2">Laser-Focused Prep</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">No generic questions. Get tested on actual skills expected by local hiring managers.</p>
                            </div>

                            <div className="p-6">
                                <BrainCircuit className="w-8 h-8 text-white mb-4" />
                                <h3 className="text-lg font-bold mb-2">Active Learning</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">Instead of passive reading, active recall through quizzes prepares your brain for real pressure.</p>
                            </div>

                            <div className="p-6">
                                <TrendingUp className="w-8 h-8 text-white mb-4" />
                                <h3 className="text-lg font-bold mb-2">Confidence Building</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">Enter your interviews knowing exactly what technical concepts to expect.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-8 text-center text-xs text-gray-400 border-t border-gray-100">
                    &copy; {new Date().getFullYear()} JobHelper. All rights reserved.
                </footer>
            </div>
        </>
    );
}