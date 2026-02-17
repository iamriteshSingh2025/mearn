import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Moon, Sun, ArrowRight, Heart, Sparkles, User, MapPin, Mail, Phone } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay }}
    >
        {children}
    </motion.div>
);

const Home = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    const services = [
        { title: "Lifepath Analysis", icon: <Star className="w-8 h-8" />, desc: "Discover your core purpose and journey." },
        { title: "Compatibility", icon: <Heart className="w-8 h-8" />, desc: "Find harmony with your partner through numbers." },
        { title: "Name Correction", icon: <Sparkles className="w-8 h-8" />, desc: "Align your name vibration for success." },
    ];

    const testimonials = [
        { name: "Sarah J.", text: "The reading was incredibly accurate. It helped me find clarity in my career." },
        { name: "Michael R.", text: "A truly mystical experience. The daily horoscope is my go-to morning routine." },
        { name: "Elena V.", text: "Mysta's insights on my relationship compatibility were spot on!" },
    ];

    return (
        <div className="relative overflow-hidden">

            {/* Hero Section */}
            <div ref={targetRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-mysta-purple/20 rounded-full blur-[100px]"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.1, 1], rotate: [0, -45, 0] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/2 -right-1/4 w-[600px] h-[600px] bg-mysta-gold/10 rounded-full blur-[80px]"
                    />
                </div>

                <motion.div style={{ opacity, scale }} className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                        className="mb-8 inline-block"
                    >
                        <Sparkles className="w-12 h-12 text-mysta-gold mx-auto mb-4 animate-spin-slow" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-5xl md:text-7xl lg:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-mysta-cream via-mysta-gold to-mysta-cream mb-6 drop-shadow-2xl"
                    >
                        Unlock Your<br />Destiny
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="text-lg md:text-2xl text-mysta-cream/80 max-w-2xl mx-auto mb-12 font-light tracking-wide leading-relaxed"
                    >
                        Ancient wisdom for the modern soul. Explore the hidden meanings behind your numbers.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="max-w-lg mx-auto bg-white/5 backdrop-blur-xl border border-white/10 p-2 rounded-full flex shadow-2xl ring-1 ring-mysta-gold/20"
                    >
                        <input
                            type="text"
                            placeholder="Enter your birth date (DD/MM/YYYY)"
                            className="w-full bg-transparent border-none px-6 py-4 text-mysta-cream placeholder:text-mysta-cream/30 focus:outline-none font-mono tracking-widest text-lg"
                        />
                        <button className="bg-mysta-gold text-mysta-dark font-serif font-bold px-8 py-3 rounded-full hover:bg-mysta-cream transition-all duration-300 whitespace-nowrap">
                            Reveal
                        </button>
                    </motion.div>
                </motion.div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-mysta-cream/50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                </div>
            </div>

            {/* Services Section */}
            <section className="py-24 bg-mysta-dark/50 relative">
                <div className="container mx-auto px-4">
                    <FadeIn>
                        <h2 className="text-4xl md:text-5xl text-center mb-16">Cosmic Services</h2>
                    </FadeIn>

                    <div className="grid md:grid-cols-3 gap-8">
                        {services.map((service, idx) => (
                            <FadeIn key={idx} delay={idx * 0.2}>
                                <div className="group p-8 border border-mysta-gold/20 rounded-2xl hover:bg-mysta-gold/5 transition-all duration-500 hover:border-mysta-gold/50 cursor-pointer h-full flex flex-col items-center text-center">
                                    <div className="mb-6 p-4 bg-mysta-purple/30 rounded-full group-hover:scale-110 transition-transform duration-500 text-mysta-gold">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl mb-4 font-serif">{service.title}</h3>
                                    <p className="text-mysta-cream/60 leading-relaxed mb-6">{service.desc}</p>
                                    <span className="text-mysta-gold text-sm uppercase tracking-widest mt-auto group-hover:underline underline-offset-4">Learn More</span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* About / Wisdom Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2 relative">
                        <FadeIn>
                            <div className="aspect-[4/5] bg-gradient-to-tr from-mysta-purple to-mysta-dark rounded-tr-[100px] rounded-bl-[100px] overflow-hidden relative border border-mysta-gold/20">
                                {/* Abstract Representation of "Mysta" */}
                                <div className="absolute inset-0 opacity-60 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop')] bg-cover bg-center"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-64 h-64 border border-mysta-gold/30 rounded-full animate-[spin_60s_linear_infinite]"></div>
                                    <div className="absolute w-48 h-48 border border-mysta-gold/30 rotate-45 animate-[spin_40s_linear_infinite]"></div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                    <div className="md:w-1/2">
                        <FadeIn delay={0.3}>
                            <h2 className="text-4xl md:text-5xl mb-6 leading-tight">Authentic Wisdom from <span className="text-mysta-gold italic">Ancient Sources</span></h2>
                            <p className="text-lg text-mysta-cream/70 mb-8 leading-relaxed">
                                Numerology is not just about prediction; it is about self-discovery. By understanding the vibrations of your numbers, you can align with the universe's rhythm and find your true path.
                            </p>
                            <div className="flex gap-8">
                                <div className="text-center">
                                    <span className="block text-4xl font-serif text-mysta-gold mb-2">10k+</span>
                                    <span className="text-sm uppercase tracking-widest text-mysta-cream/50">Readings</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-4xl font-serif text-mysta-gold mb-2">98%</span>
                                    <span className="text-sm uppercase tracking-widest text-mysta-cream/50">Accuracy</span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-mysta-gold/5">
                <div className="container mx-auto px-4 text-center">
                    <FadeIn>
                        <h2 className="text-4xl mb-16">Celestial Whispers</h2>
                    </FadeIn>
                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((test, idx) => (
                            <FadeIn key={idx} delay={idx * 0.2}>
                                <div className="p-8 bg-mysta-dark/40 backdrop-blur-sm rounded-xl border border-mysta-gold/10 relative">
                                    <div className="text-mysta-gold text-4xl font-serif absolute top-4 left-4">"</div>
                                    <p className="text-mysta-cream/80 italic mb-6 relative z-10 pt-4">{test.text}</p>
                                    <h4 className="font-serif text-mysta-gold">{test.name}</h4>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black/90 pt-20 pb-10 border-t border-mysta-gold/20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-12 mb-16">
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <Star className="text-mysta-gold fill-mysta-gold" />
                                <span className="text-2xl font-serif font-bold tracking-widest">MYSTA</span>
                            </div>
                            <p className="text-mysta-cream/50 text-sm leading-relaxed">
                                Guiding you through the celestial pathways of your life using the ancient science of numbers.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-lg mb-6 uppercase tracking-widest text-mysta-cream/80">Services</h4>
                            <ul className="space-y-4 text-mysta-cream/60 text-sm">
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Numerology Reading</li>
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Tarot Consultation</li>
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Birth Chart Analysis</li>
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Gemstone Recommendation</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg mb-6 uppercase tracking-widest text-mysta-cream/80">Quick Links</h4>
                            <ul className="space-y-4 text-mysta-cream/60 text-sm">
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">About Us</li>
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Blog</li>
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Contact</li>
                                <li className="hover:text-mysta-gold cursor-pointer transition-colors">Privacy Policy</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg mb-6 uppercase tracking-widest text-mysta-cream/80">Contact</h4>
                            <ul className="space-y-4 text-mysta-cream/60 text-sm">
                                <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-mysta-gold" /> hello@mysta.com</li>
                                <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-mysta-gold" /> +1 (555) 123-4567</li>
                                <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-mysta-gold" /> 123 Cosmic Way, Galaxy City</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-mysta-cream/30 text-xs">© 2026 Mysta Numerology. All rights reserved.</p>
                        <div className="flex gap-6 text-mysta-cream/30">
                            {/* Social Icons would go here */}
                            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-mysta-gold hover:text-mysta-gold transition-colors cursor-pointer">IG</div>
                            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-mysta-gold hover:text-mysta-gold transition-colors cursor-pointer">TW</div>
                            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-mysta-gold hover:text-mysta-gold transition-colors cursor-pointer">YT</div>
                        </div>
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default Home;
