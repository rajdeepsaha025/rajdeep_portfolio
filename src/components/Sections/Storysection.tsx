import { useState, useEffect } from 'react';
import FlowArt, { FlowSection } from '../story-scroll';
import profileImg from '../../asset/img/profile.png';
import { GlowCard } from '../ui/GlowCard';
import { Certificate } from '../ui/certificate';
import HowItWorks from '../ui/how-it-works';

const visionFeatures = [
    {
        title: "10K+ Artists & $2M+ Paid",
        description: "Massive scale and payouts: artists from 80 countries. $2M+ paid directly in year one. Zero hidden fees.",
        colors: { bg: "bg-white", text: "text-[#1A3DE8]", border: "border-transparent" }
    },
    {
        title: "100% Artist-owned",
        description: "Every decision we make starts with the creator.",
        colors: { bg: "bg-[#1A3DE8]", text: "text-white", border: "border-white/30" }
    },
    {
        title: "Open access",
        description: "No invite codes. No waiting lists. If you make art, you belong here.",
        colors: { bg: "bg-white", text: "text-[#1A3DE8]", border: "border-transparent" }
    },
    {
        title: "Global reach",
        description: "Your work seen in 120+ countries from day one.",
        colors: { bg: "bg-[#1A3DE8]", text: "text-white", border: "border-white/30" }
    },
    {
        title: "Artist-first economics",
        description: "You keep 90% of every sale. The remaining 10% funds the platform and the mission.",
        colors: { bg: "bg-white", text: "text-[#1A3DE8]", border: "border-transparent" }
    }
];

export function Storysection() {
    const [leetcodeStats, setLeetcodeStats] = useState({
        totalSolved: 27,
        easySolved: 11,
        totalEasy: 957,
        mediumSolved: 14,
        totalMedium: 2093,
        hardSolved: 2,
        totalHard: 959,
        ranking: 3728730
    });

    useEffect(() => {
        fetch('https://alfa-leetcode-api.onrender.com/rajdeepsaha025/profile')
            .then(res => res.json())
            .then(data => {
                if (data && data.totalSolved !== undefined) {
                    setLeetcodeStats({
                        totalSolved: data.totalSolved,
                        easySolved: data.easySolved,
                        totalEasy: data.totalEasy,
                        mediumSolved: data.mediumSolved,
                        totalMedium: data.totalMedium,
                        hardSolved: data.hardSolved,
                        totalHard: data.totalHard,
                        ranking: data.ranking
                    });
                }
            })
            .catch(err => console.error('Error fetching LeetCode stats:', err));
    }, []);

    return (
        <div className='w-full min-h-svh overflow-hidden'>
            <FlowArt aria-label="Présentation Flow Art">
                <FlowSection aria-label="Qui nous sommes" style={{ backgroundColor: '#fd5200', color: '#fff' }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]">01 — Who am I</p>
                    <hr className="my-[2vw] border-none border-t border-black opacity-100" />

                    {/* Two-column layout: image left, content right */}
                    <div className="flex flex-col lg:flex-row gap-[4vw] flex-1">

                        {/* Profile image — left column */}
                        <div className="flex-shrink-0 w-full lg:w-[clamp(220px,28vw,420px)] flex items-center justify-center">
                            <img
                                src={profileImg}
                                alt="Rajdeep Saha"
                                className="w-full h-full max-h-[70vh] object-cover object-top rounded-2xl shadow-xl aspect-[3/4]"
                            />
                        </div>

                        {/* Text content — right column */}
                        <div className="flex flex-col justify-between flex-1">
                            <div>
                                <h1 className="text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.85] uppercase tracking-tight">
                                    Creating
                                    <br />
                                    Without
                                    <br />
                                    Limits
                                </h1>
                            </div>
                            <hr className="my-[2vw] border-none border-t border-black opacity-100" />
                            <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
                                Hi, I'm Rajdeep Saha, an MCA student passionate about software development, frontend engineering,
                                and building practical digital products. I enjoy turning ideas into clean, functional,
                                and user-friendly applications while continuously learning modern technologies.
                            </p>
                        </div>
                    </div>
                    <div className="w-[90vw] mx-auto my-auto">
                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-[3vw]">
                            <div className="min-w-0 sm:min-w-[140px] flex-1">
                                <p className="mb-2 text-sm font-bold uppercase tracking-wider">Academics</p>
                                <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                    I am currently pursuing my Master of Computer Applications (MCA) at
                                    SRM Institute of Science and Technology, Kattankulathur. My primary interests
                                    lie in frontend development, AI-powered applications, problem solving, and modern web technologies.
                                </p>
                            </div>
                            <div className="min-w-0 sm:min-w-[140px] flex-1">
                                <p className="mb-2 text-sm font-bold uppercase tracking-wider">Intrest</p>
                                <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                    I started my journey with programming out of curiosity and gradually developed
                                    a strong interest in creating real-world applications that combine creativity with logic.
                                    Over time, I have worked on academic projects, self-learning projects, and hands-on experiments
                                    involving React, JavaScript, Python, databases, APIs, and AI tools.
                                </p>
                            </div>
                            <div className="min-w-0 sm:min-w-[140px] flex-1">
                                <p className="mb-2 text-sm font-bold uppercase tracking-wider">Believe</p>
                                <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                    I believe in continuous learning and improving through practical implementation.
                                    My goal is to become a highly skilled software developer capable of building scalable
                                    applications and impactful digital solutions.
                                </p>
                            </div>
                        </div>
                    </div>
                </FlowSection>

                {/* <FlowSection aria-label="La mission" style={{ backgroundColor: '#000', color: '#fff' }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]">02 — The mission</p>
                    <hr className="my-[2vw] border-none border-t border-white/60" />
                    <div>
                        <h2
                            className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight"
                        >
                            Art
                            <br />
                            First
                            <br />
                            Always
                        </h2>
                    </div>
                    <hr className="my-[2vw] border-none border-t border-white/60" />
                    <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
                        A global community built for artists, by artists. We&apos;re rewriting the rules of how
                        creative work gets seen, shared, and valued.
                    </p>
                    <hr className="my-[2vw] border-none border-t border-white/60" />
                    <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-[3vw]">
                        <div className="min-w-0 sm:min-w-[140px] flex-1">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Discovery</p>
                            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                Human-curated collections that put real eyes on real art. No algorithms deciding your
                                fate.
                            </p>
                        </div>
                        <div className="min-w-0 sm:min-w-[140px] flex-1">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Community</p>
                            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                Find collaborators, mentors, and fellow creatives who push your work forward.
                            </p>
                        </div>
                        <div className="min-w-[180px] flex-1">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Value</p>
                            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                Fair pricing. Transparent commissions. Artists keep what they earn. Always.
                            </p>
                        </div>
                    </div>
                    <hr className="my-[2vw] border-none border-t border-white/60" />
                    <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-[3vw]">
                        <div className="min-w-0 sm:min-w-[140px] flex-1">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Exhibitions</p>
                            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                Virtual and physical showcases curated from our global network.
                            </p>
                        </div>
                        <div className="min-w-[180px] flex-1">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Mentorship</p>
                            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                Paired guidance from established artists who&apos;ve walked the path.
                            </p>
                        </div>
                        <div className="min-w-[180px] flex-1">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Residencies</p>
                            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                                Access funded creative retreats around the world.
                            </p>
                        </div>
                    </div>
                    <hr className="my-[2vw] border-none border-t border-white/60" />
                    <p className="mt-auto ml-auto max-w-[50ch] text-right text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
                        Every feature we build starts with one question — does this serve the artist?
                    </p>
                </FlowSection> */}

                <FlowSection aria-label="LeetCode and Certifications" style={{ backgroundColor: '#F5F0E8', color: '#000' }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]">03 — Skills &amp; Credentials</p>
                    <hr className="my-[2vw] border-none border-t border-black/60" />

                    {/* Section heading */}
                    <div>
                        <h2 className="text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.85] uppercase tracking-tight">
                            Code.
                            <br />
                            Learn.
                            <br />
                            Solve.
                        </h2>
                    </div>

                    <hr className="my-[2vw] border-none border-t border-black/60" />

                    {/* ── LeetCode stats ── */}
                    <div className="flex flex-col lg:flex-row gap-[4vw] items-start">

                        {/* Left: label + blurb */}
                        <div className="flex-1 min-w-0 min-h-[200px]">
                            <p className="mb-3 text-base font-bold uppercase tracking-wider">LeetCode — rajdeepsaha025</p>
                            <p className="text-[clamp(1.1rem,1.8vw,1.6rem)] leading-relaxed opacity-70 max-w-[45ch]">
                                Practising algorithmic thinking daily. Ranked <strong>#{leetcodeStats.ranking.toLocaleString()}</strong> globally with a focus on data structures and problem-solving fundamentals.
                            </p>
                        </div>

                        {/* Right: large stat card */}
                        <div className="flex flex-col gap-5 w-full lg:w-auto">

                            {/* Solved ring card — larger */}
                            <div
                                className="relative flex items-center gap-10 rounded-3xl px-10 py-8 overflow-hidden"
                                style={{ background: 'rgba(0,0,0,0.06)', border: '1.5px solid rgba(0,0,0,0.12)' }}
                            >
                                {/* Large donut chart (SVG) */}
                                <svg width="140" height="140" viewBox="0 0 140 140" className="shrink-0" aria-hidden="true">
                                    <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="12" />
                                    {/* Easy — green */}
                                    <circle cx="70" cy="70" r="56" fill="none" stroke="#22c55e" strokeWidth="12"
                                        strokeDasharray={`${leetcodeStats.totalSolved > 0 ? (leetcodeStats.easySolved / leetcodeStats.totalSolved) * 352 : 0} 352`} strokeDashoffset="0"
                                        strokeLinecap="round" transform="rotate(-90 70 70)" />
                                    {/* Med — yellow */}
                                    <circle cx="70" cy="70" r="56" fill="none" stroke="#eab308" strokeWidth="12"
                                        strokeDasharray={`${leetcodeStats.totalSolved > 0 ? (leetcodeStats.mediumSolved / leetcodeStats.totalSolved) * 352 : 0} 352`} strokeDashoffset={`-${leetcodeStats.totalSolved > 0 ? (leetcodeStats.easySolved / leetcodeStats.totalSolved) * 352 : 0}`}
                                        strokeLinecap="round" transform="rotate(-90 70 70)" />
                                    {/* Hard — red */}
                                    <circle cx="70" cy="70" r="56" fill="none" stroke="#ef4444" strokeWidth="12"
                                        strokeDasharray={`${leetcodeStats.totalSolved > 0 ? (leetcodeStats.hardSolved / leetcodeStats.totalSolved) * 352 : 0} 352`} strokeDashoffset={`-${leetcodeStats.totalSolved > 0 ? ((leetcodeStats.easySolved + leetcodeStats.mediumSolved) / leetcodeStats.totalSolved) * 352 : 0}`}
                                        strokeLinecap="round" transform="rotate(-90 70 70)" />
                                    <text x="70" y="64" textAnchor="middle" fontSize="26" fontWeight="800" fill="currentColor">{leetcodeStats.totalSolved}</text>
                                    <text x="70" y="82" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.6">Solved</text>
                                </svg>

                                {/* Breakdown — larger text */}
                                <div className="flex flex-col gap-4 min-w-[160px]">
                                    <div className="flex items-center gap-3">
                                        <span className="w-3 h-3 rounded-full bg-green-500 shrink-0" />
                                        <span className="text-sm font-semibold" style={{ color: '#15803d' }}>Easy</span>
                                        <span className="text-sm font-bold ml-auto pl-6">{leetcodeStats.easySolved} <span className="font-normal opacity-50 text-xs">/ {leetcodeStats.totalEasy}</span></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="w-3 h-3 rounded-full bg-yellow-500 shrink-0" />
                                        <span className="text-sm font-semibold" style={{ color: '#a16207' }}>Med.</span>
                                        <span className="text-sm font-bold ml-auto pl-6">{leetcodeStats.mediumSolved} <span className="font-normal opacity-50 text-xs">/ {leetcodeStats.totalMedium}</span></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="w-3 h-3 rounded-full bg-red-500 shrink-0" />
                                        <span className="text-sm font-semibold" style={{ color: '#b91c1c' }}>Hard</span>
                                        <span className="text-sm font-bold ml-auto pl-6">{leetcodeStats.hardSolved} <span className="font-normal opacity-50 text-xs">/ {leetcodeStats.totalHard}</span></span>
                                    </div>
                                    <div className="mt-1 pt-3 border-t border-black/10 flex items-center gap-2">
                                        <span className="text-xs uppercase tracking-wider opacity-50">Global Rank</span>
                                        <span className="text-sm font-bold">#{leetcodeStats.ranking.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Profile link */}
                            <a
                                href="https://leetcode.com/u/rajdeepsaha025/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-200"
                                style={{ background: '#FFA116', color: '#1a1a1a' }}
                                aria-label="View LeetCode profile"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                                </svg>
                                View LeetCode Profile
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <hr className="my-[2vw] border-none border-t border-black/60" />

                    {/* ── Certifications ── */}
                    <div className="flex flex-col items-center text-center">
                        <p className="mb-4 text-sm font-bold uppercase tracking-wider">Certifications</p>
                        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 w-full">
                            <Certificate
                                title="React Basics"
                                subtitle="Coursera · Meta"
                                date="September 2025"
                                href="https://www.coursera.org/account/accomplishments/verify/8D9N45FIXTQA"
                            />
                            <Certificate
                                title="AI-ML Virtual Internship"
                                subtitle="AICTE · EduSkills"
                                date="June 2026"
                                href='https://certificate.eduskillsfoundation.org/verify/45f5a353d5b07bfa5de3/45f5a353d5b07bfa5de3'
                            />
                        </div>
                    </div>
                </FlowSection>

                <FlowSection aria-label="La vision" style={{ backgroundColor: '#1A3DE8', color: '#fff' }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]">04 — The vision</p>
                    <hr className="my-[2vw] border-none border-t border-white/50" />
                    <div>
                        <h2
                            className="text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.85] uppercase tracking-tight"
                        >
                            HOW i
                            <br />
                            SATRTED
                            <br />
                            MY JOURNY
                        </h2>
                    </div>
                    <hr className="my-[2vw] border-none border-t border-white/50" />
                    <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
                        We&apos;re not just building a platform. We&apos;re building a movement.
                    </p>
                    <hr className="my-[2vw] border-none border-t border-white/50" />
                    <div className="w-full">
                        <HowItWorks className="bg-transparent dark:bg-transparent !px-0" features={visionFeatures} />
                    </div>
                </FlowSection>

                <FlowSection aria-label="Projects" style={{ backgroundColor: '#000', color: '#fff' }}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]">05 — Projects</p>
                    <hr className="my-[2vw] border-none border-t border-white/20" />
                    <div>
                        <h2 className="text-[clamp(2.5rem,8vw,8rem)] font-bold leading-[0.85] uppercase tracking-tight">
                            My
                            <br />
                            Work
                        </h2>
                    </div>
                    <hr className="my-[2vw] border-none border-t border-white/20" />
                    <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.5rem)] font-normal leading-relaxed opacity-70">
                        A collection of projects I&apos;ve built — ranging from games and tools to full-stack applications.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                        {[
                            {
                                name: 'Tic-Tac-Toe',
                                description: 'Classic Tic-Tac-Toe game built with a clean UI. Play against a friend locally.',
                                tags: ['React', 'JavaScript', 'CSS'],
                                github: 'https://github.com/rajdeepsaha025/Tic-Tac-Toe',
                                demo: 'https://github.com/rajdeepsaha025/Tic-Tac-Toe',
                                color: 'blue' as const,
                            },
                            {
                                name: 'URL Shortener',
                                description: 'A fast URL shortener that generates compact shareable links.',
                                tags: ['Node.js', 'Express', 'MongoDB'],
                                github: 'https://github.com/rajdeepsaha025/url-shortner',
                                demo: 'https://github.com/rajdeepsaha025/url-shortner',
                                color: 'purple' as const,
                            },
                            {
                                name: 'rajdeepsaha025',
                                description: 'My GitHub profile README — crafted to showcase my skills and journey.',
                                tags: ['Markdown', 'GitHub'],
                                github: 'https://github.com/rajdeepsaha025/rajdeepsaha025',
                                demo: 'https://github.com/rajdeepsaha025',
                                color: 'green' as const,
                            },
                            {
                                name: 'Sanvya Nexus',
                                description: 'Healthcare platform Nexus — connecting patients and providers seamlessly.',
                                tags: ['React', 'TypeScript', 'Tailwind'],
                                github: 'https://github.com/sanvyahealth/Sanvya-Nexus',
                                demo: 'https://github.com/sanvyahealth/Sanvya-Nexus',
                                color: 'orange' as const,
                            },
                            {
                                name: 'Nitrostack',
                                description: 'A developer productivity tool stack for rapid project bootstrapping.',
                                tags: ['JavaScript', 'CLI', 'Node.js'],
                                github: 'https://github.com/rajdeepsaha025/nitrostack',
                                demo: 'https://github.com/rajdeepsaha025/nitrostack',
                                color: 'red' as const,
                            },
                            {
                                name: 'SafeSignal',
                                description: 'Safety alert app that sends distress signals with location in emergencies.',
                                tags: ['React Native', 'Firebase', 'Maps'],
                                github: 'https://github.com/rajdeepsaha025/SafeSignal',
                                demo: 'https://github.com/rajdeepsaha025/SafeSignal',
                                color: 'blue' as const,
                            },
                        ].map((project) => (
                            <GlowCard
                                key={project.name}
                                glowColor={project.color}
                                customSize
                                className="w-full min-h-[260px] flex flex-col justify-between"
                            >
                                <div className="flex flex-col gap-3 h-full">
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-lg font-bold text-white leading-tight">{project.name}</h3>
                                        <p className="text-sm text-white/60 leading-relaxed">{project.description}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[0.65rem] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border border-white/20 text-white/50"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-3 pt-3 border-t border-white/10">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white transition-colors duration-200"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
                                            </svg>
                                            GitHub
                                        </a>
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white transition-colors duration-200"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                <polyline points="15 3 21 3 21 9" />
                                                <line x1="10" y1="14" x2="21" y2="3" />
                                            </svg>
                                            Live Demo
                                        </a>
                                    </div>
                                </div>
                            </GlowCard>
                        ))}
                    </div>
                </FlowSection>
            </FlowArt>
        </div>
    );
}

export default Storysection
