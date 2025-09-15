import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
    ChevronDown,
    Download,
    ExternalLink,
    Loader2
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FaBehance, FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import Airbnb from "../assets/airbnb.png";
import CarRental from "../assets/car.png";
import Coffee from "../assets/coffee.png";
import JobPortal from "../assets/job .png";
import Music from "../assets/music.png";
import Typing from "../assets/typing.png";
import Bg from "/bg.svg";


const Portfolio = () => {
    const [loading, setLoading] = useState(true);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const { scrollYProgress } = useScroll();
    const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

    useEffect(() => {
        // Loading screen timer
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            clearTimeout(timer);
        };
    }, []);

    // Constellation background component
    const ConstellationBackground = () => {
        const stars = Array.from({ length: 100 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.8 + 0.2
        }));

        const connections = Array.from({ length: 30 }, (_, i) => {
            const start = stars[Math.floor(Math.random() * stars.length)];
            const end = stars[Math.floor(Math.random() * stars.length)];
            return { id: i, start, end };
        });

        return (
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <svg className="w-full h-full">
                    {/* Constellation lines */}
                    {connections.map((connection) => (
                        <motion.line
                            key={connection.id}
                            x1={`${connection.start.x}%`}
                            y1={`${connection.start.y}%`}
                            x2={`${connection.end.x}%`}
                            y2={`${connection.end.y}%`}
                            stroke="rgba(147, 197, 253, 0.3)"
                            strokeWidth="1"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.3 }}
                            transition={{ duration: 2, delay: connection.id * 0.1 }}
                        />
                    ))}

                    {/* Stars */}
                    {stars.map((star) => (
                        <motion.circle
                            key={star.id}
                            cx={`${star.x}%`}
                            cy={`${star.y}%`}
                            r={star.size}
                            fill="rgba(147, 197, 253, 0.8)"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: star.opacity }}
                            transition={{
                                duration: 1,
                                delay: star.id * 0.01,
                                repeat: Infinity,
                                repeatType: "reverse",
                                repeatDelay: Math.random() * 3
                            }}
                        />
                    ))}
                </svg>
            </div>
        );
    };

    // Loading Screen Component
    const LoadingScreen = () => (
        <motion.div
            className="fixed inset-0 bg-slate-900 z-50 flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="text-center">
                <motion.div
                    className="relative w-32 h-32 mx-auto mb-8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                    <div className="absolute inset-0 rounded-full border-4 border-blue-500/30"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-purple-500"></div>
                </motion.div>

                <motion.h2
                    className="text-2xl font-bold text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    Roshni Mandhani
                </motion.h2>

                <motion.div
                    className="flex items-center justify-center gap-2 text-blue-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    <Loader2 className="animate-spin" size={20} />
                    <span>Crafting digital experiences...</span>
                </motion.div>

                <motion.div
                    className="mt-8 w-64 h-1 bg-slate-800 rounded-full overflow-hidden mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, delay: 0.5 }}
                    />
                </motion.div>
            </div>
        </motion.div>
    );

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10
            }
        }
    };

    const projects = [
        {
            title: "Car Rental Website",
            description: "A responsive car rental platform built with HTML and CSS, featuring an intuitive UI and seamless booking experience.",
            image: CarRental,
            link: "https://github.com/ROSHNII28/car-rental-website",
            tech: []
        },
        {
            title: "Job Portal",
            description: "A Django-based job portal with FastAPI integrations for real-time processing and resume builder feature.",
            image: JobPortal,
            link: "https://github.com/ROSHNII28/Django_Job_Portal",
            tech: []
        },
        {
            title: "Typing Game",
            description: " fun and interactive typing speed test game built with HTML, CSS, and JavaScript, featuring real-time feedback and progress tracking.",
            image: Typing,
            link: "https://github.com/ROSHNII28/TYPING-GAME",
            tech: []
        },

        {
            title: "Music Player",
            description: " sleek music player built with HTML, CSS, and JavaScript, featuring a dynamic playlist and smooth audio controls.",
            image: Music,
            link: "https://github.com/ROSHNII28/Music--Player",
            tech: []
        },

        {
            title: "Coffee App Desgining",
            description: " leek and modern music player UI designed in Figma with interactive playlist layout and stylish controls.",
            image: Coffee,
            link: "https://www.behance.net/gallery/187311831/COFFEE",
            tech: []
        },

        {
            title: "AirBnb Redesgin",
            description: "Clean and modern Airbnb interface designed in Figma, showcasing intuitive navigation, booking flow, and visually appealing layouts.",
            image: Airbnb,
            link: "https://www.behance.net/gallery/199674699/Airbnb-redesgin",
            tech: []
        },
    ];

    const skills = [
    ];

    const stats = [
    ];

    if (loading) {
        return <LoadingScreen />;
    }

    return (
        <AnimatePresence>
            <div className="min-h-screen bg-slate-900 text-white overflow-hidden relative">
                {/* Constellation Background */}
                <ConstellationBackground />

                {/* Animated Background Gradient */}
                <motion.div
                    className="fixed inset-0 opacity-20"
                    style={{ y: yBg }}
                >
                    <div
                        className="absolute inset-0 bg-gradient-radial from-blue-500 via-transparent to-transparent transition-all duration-1000"
                        style={{
                            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`
                        }}
                    />
                </motion.div>

                {/* Navigation */}
                <motion.nav
                    className="fixed top-0 w-full z-40 backdrop-blur-xl bg-slate-900/20 border-b border-white/10"
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
                >
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex justify-between items-center">
                            <motion.div
                                className="flex items-center gap-3"
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-0.5">
                                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                                        <span className="text-sm font-bold"></span>
                                    </div>
                                </div>
                                <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    Roshnii
                                </div>
                            </motion.div>

                            <div className="hidden md:flex space-x-8">
                                {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                                    <motion.a
                                        key={item}
                                        href={`#${item.toLowerCase()}`}
                                        className="text-gray-300 hover:text-white transition-colors relative group"
                                        whileHover={{ y: -2 }}
                                    >
                                        {item}
                                        <motion.div
                                            className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"
                                        />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.nav>

                {/* Hero Section */}
                <section className="relative min-h-screen pt-20 flex items-center justify-center px-6">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="text-left"
                        >


                            <motion.h1
                                className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                                variants={itemVariants}
                            >
                                <span className="text-white">Hi, I'm </span>
                                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    Roshni Mandhani
                                </span>
                            </motion.h1>

                            <motion.p
                                className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
                                variants={itemVariants}
                            >
                                I craft digital interfaces where design meets development —
                                creating websites that look beautiful and feel effortless.
                            </motion.p>

                            <motion.div
                                className="mb-8"
                                variants={itemVariants}
                            >
                                <div className="flex items-center gap-2 text-gray-400">
                                    <span className="font-mono text-blue-400"></span>
                                    <span></span>
                                    <span className="font-mono text-purple-400">Web Developer & UI Designer</span>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex flex-col sm:flex-row gap-4"
                                variants={itemVariants}
                            >
                                <motion.a
                                    href='https://github.com/ROSHNII28'
                                    target='_blank'
                                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-2xl relative overflow-hidden"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        View My Work
                                        <ExternalLink size={18} />
                                    </span>
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                    />
                                </motion.a>

                                <motion.button
                                    className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-all"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="flex items-center justify-center gap-2">
                                        <Download size={18} />
                                        Download CV
                                    </span>
                                </motion.button>
                            </motion.div>

                            <motion.div
                                className="flex gap-4 mt-8"
                                variants={itemVariants}
                            >
                                {[
                                    { Icon: FaGithub, href: "https://github.com/ROSHNII28" },
                                    { Icon: FaLinkedin, href: "https://www.linkedin.com/in/roshni-mandhani-8a699a254/" },
                                    { Icon: FaXTwitter, href: "https://www.x.com/ROSHNIII_28" },
                                    { Icon: FaBehance, href: "https://www.behance.net/roshniiiimandhani" },
                                ].map(({ Icon, href }, index) => (
                                    <motion.a
                                        key={index}
                                        href={href}
                                        target='_blank'
                                        className="p-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/10 transition-all group"
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Icon size={24} className="text-gray-300 group-hover:text-white transition-colors" />
                                    </motion.a>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Right Content - Animated Circle */}
                        <motion.div
                            className="flex items-center justify-center"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                        >
                            <div className="relative">
                                <motion.div
                                    className="w-[30rem] "
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1, scale: 1.1 }}
                                    transition={{ duration: 3 }}
                                >


                                    <img src={Bg} />
                                </motion.div>

                                {/* Floating elements */}
                                <motion.div
                                    className="absolute -top-4 left-1/4 w-8 h-8 bg-blue-500/20 rounded-full backdrop-blur-md border border-blue-500/30"
                                    animate={{ y: [-10, 10, -10] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />
                                <motion.div
                                    className="absolute -bottom-4 right-1/4 w-6 h-6 bg-purple-500/20 rounded-full backdrop-blur-md border border-purple-500/30"
                                    animate={{ y: [10, -10, 10] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                />
                                <motion.div
                                    className="absolute top-1/4 -right-4 w-4 h-4 bg-pink-500/20 rounded-full backdrop-blur-md border border-pink-500/30"
                                    animate={{ x: [-5, 5, -5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <ChevronDown size={32} className="text-gray-400" />
                    </motion.div>
                </section>

                {/* Stats Section */}
                <section className="py-20 px-6">
                    <motion.div
                        className="max-w-6xl mx-auto"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        className="text-center p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:bg-white/10 transition-all group"
                                        whileHover={{ scale: 1.05, y: -10 }}
                                        initial={{ opacity: 0, y: 50 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.2, duration: 0.8 }}
                                    >
                                        <Icon size={48} className="text-blue-400 mx-auto mb-4 group-hover:text-blue-300 transition-colors" />
                                        <motion.div
                                            className="text-4xl font-bold text-white mb-2"
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.2 + 0.5, type: "spring", stiffness: 200 }}
                                        >
                                            {stat.value}
                                        </motion.div>
                                        <div className="text-gray-300">{stat.label}</div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </section>

                {/* About Me Section */}
                <section id="about" className="py-20 px-6">
                    <motion.div
                        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        {/* Left: Image */}
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="flex justify-center"
                        >
                            <img
                                src="/about.png"   // ✅ ab yeh direct kaam karega
                                alt="About illustration"
                                className="rounded-2xl w-full max-w-md shadow-lg"
                            />
                        </motion.div>

                        {/* Right: Text */}
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.h2
                                className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                About Me
                            </motion.h2>

                            {/* Paragraph 1 */}
                            <motion.p
                                className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Hello! I’m <span className="font-semibold text-purple-400">Roshni Mandhani</span>,
                                a passionate <span className="font-semibold">Web Developer</span> and
                                <span className="font-semibold"> UI/UX Designer</span> who loves blending creativity with technology.
                            </motion.p>

                            {/* Paragraph 2 */}
                            <motion.p
                                className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                I specialize in crafting digital experiences that are not only visually appealing
                                but also highly functional. From building responsive websites to designing smooth interfaces,
                                I believe design and code should go hand in hand.
                            </motion.p>

                            {/* Paragraph 3 */}
                            <motion.p
                                className="text-lg md:text-xl text-gray-300 leading-relaxed"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                            >
                                Beyond work, I enjoy exploring new tools, sketching ideas, and collaborating with creative minds.
                                Every project is an opportunity to learn, grow, and deliver meaningful impact.
                            </motion.p>
                        </motion.div>
                    </motion.div>
                </section>


                {/* Projects Section */}
                <section id="projects" className="py-20 px-6">
                    <motion.div
                        className="max-w-6xl mx-auto"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <motion.h2
                            className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            Featured Projects
                        </motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project, index) => (
                                <motion.div
                                    key={index}
                                    className="group bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all"
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.8 }}
                                    whileHover={{ scale: 1.02, y: -10 }}
                                >
                                    <div className="relative overflow-hidden">
                                        <motion.img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-48 object-cover"
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 0.5 }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                                        <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tech.map((tech, techIndex) => (
                                                <span
                                                    key={techIndex}
                                                    className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm border border-blue-500/20"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        <motion.a
                                            href={project.link}
                                            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group"
                                            whileHover={{ x: 5 }}
                                        >
                                            View Project
                                            <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </motion.a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* Contact Section 
                <section id="contact" className="py-20 px-6">
                    <motion.div
                        className="max-w-4xl mx-auto text-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <motion.h2
                            className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            Let's Work Together
                        </motion.h2>

                        <motion.p
                            className="text-xl text-gray-300 mb-12"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Ready to bring your ideas to life? Let's create something amazing together.
                        </motion.p>

                        <motion.div
                            className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:bg-white/10 transition-all max-w-md mx-auto group"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            whileHover={{ scale: 1.02, y: -5 }}
                        >
                            <Mail size={48} className="text-blue-400 mx-auto mb-4 group-hover:text-blue-300 transition-colors" />
                            <h3 className="text-xl font-semibold text-white mb-2">Get In Touch</h3>
                            <p className="text-gray-300 mb-6">Drop me a line and let's discuss your project</p>
                            <motion.button
                                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-blue-500/25 transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Send Message
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </section>*/}

                {/* Contact Section */}
                <section id="contact" className="py-20 px-6">
                    <motion.div
                        className="max-w-4xl mx-auto text-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <motion.h2
                            className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            Let's Work Together
                        </motion.h2>

                        <motion.p
                            className="text-xl text-gray-300 mb-12"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Ready to bring your ideas to life? Fill out the form and let’s connect.
                        </motion.p>

                        {/* Contact Form */}
                        <motion.form
                            action="https://formspree.io/f/xldwknda"  // <-- Formspree URL here
                            method="POST"
                            className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 max-w-lg mx-auto group text-left"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            {/* Name */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-200 mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Your name"
                                />
                            </div>

                            {/* Email */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-200 mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="you@example.com"
                                />
                            </div>

                            {/* Message */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-200 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-blue-500/25 transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Send Message
                            </motion.button>
                        </motion.form>
                    </motion.div>
                </section>



                {/* Footer */}
                <footer className="py-12 px-6 border-t border-white/10 backdrop-blur-xl">
                    <div className="max-w-6xl mx-auto text-center">
                        <p className="text-gray-400">© 2025 Roshni Mandhani.</p>
                    </div>
                </footer>
            </div>
        </AnimatePresence>
    );
};

export default Portfolio;





// /