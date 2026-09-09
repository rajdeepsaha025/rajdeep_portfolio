import ContactCards, { GithubCard, GithubIcon } from "@/components/ui/contact-cards";
import profileImg from '../../asset/img/profile.png';

const ICONS_ROW1 = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg"
];

const ICONS_ROW2 = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
];

// Utility to repeat icons enough times
const repeatedIcons = (icons: string[], repeat = 4) => Array.from({ length: repeat }).flatMap(() => icons);

export default function Integration() {
    return (
        <section className="relative py-32 overflow-hidden bg-white dark:bg-[#111111] z-0">
            {/* Light grid background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px] -z-10" />

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6 text-center flex flex-col items-center z-10">
                <span className="inline-block px-3 py-1 mb-4 text-sm rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white">
                    Let's Connect
                </span>
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-black dark:text-white">
                    Let's Work Together
                </h1>
                <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
                    I’m always open to new collaborations, projects, and opportunities to contribute my skills and learn.
                </p>

                <div className="relative mt-8 flex flex-col justify-center items-center gap-8 z-20">
                    <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl ring ring-zinc-900/10 dark:ring-zinc-100/10 p-2 overflow-hidden w-fit">
                        <GithubCard
                            github={{ 
                                username: 'rajdeepsaha025', 
                                url: 'https://github.com/rajdeepsaha025',
                                avatar: <img src={profileImg} alt="Rajdeep Saha" className="block size-10 shrink-0 rounded-full object-cover" />
                            }}
                            contributionsLabel="contributions in the last year"
                        />
                    </div>

                    <ContactCards
                        email="rajdeepsaha20032003@gmail.com"
                        links={[
                            {
                                label: 'GitHub',
                                href: 'https://github.com/rajdeepsaha025',
                                icon: <GithubIcon />,
                                card: (
                                    <div className="px-4 py-2 text-sm font-medium whitespace-nowrap text-black dark:text-white">View GitHub Profile</div>
                                )
                            },
                            {
                                label: 'LinkedIn',
                                href: 'https://linkedin.com/in/rajdeep025',
                                icon: <LinkedinIcon />,
                                card: (
                                    <div className="w-72">
                                        <div className="h-16 bg-gradient-to-br from-[#0A66C2] to-[#0A66C2]/30" />
                                        <div className="flex flex-col gap-1 px-4 pt-2 pb-4 text-left">
                                            <div className="-mt-11 mb-1 w-fit">
                                                <img src={profileImg} alt="Rajdeep Saha" className="block size-14 rounded-full ring-4 ring-white dark:ring-zinc-900 object-cover" />
                                            </div>
                                            <span className="font-medium text-black dark:text-white">Rajdeep Saha</span>
                                            <span className="text-sm text-zinc-500">Software Developer</span>
                                        </div>
                                    </div>
                                ),
                            }
                        ]}
                    />
                </div>

                {/* Carousel */}
                <div className="mt-12 w-full overflow-hidden relative pb-2 -z-10">
                    {/* Row 1 */}
                    <div className="flex gap-10 whitespace-nowrap animate-scroll-left">
                        {repeatedIcons(ICONS_ROW1, 4).map((src, i) => (
                            <div key={i} className="h-16 w-16 flex-shrink-0 rounded-full bg-white shadow-md flex items-center justify-center border border-gray-100 dark:border-gray-700">
                                <img src={src} alt="icon" className="h-9 w-9 object-contain" />
                            </div>
                        ))}
                    </div>

                    {/* Row 2 */}
                    <div className="flex gap-10 whitespace-nowrap mt-6 animate-scroll-right">
                        {repeatedIcons(ICONS_ROW2, 4).map((src, i) => (
                            <div key={i} className="h-16 w-16 flex-shrink-0 rounded-full bg-white shadow-md flex items-center justify-center border border-gray-100 dark:border-gray-700">
                                <img src={src} alt="icon" className="h-9 w-9 object-contain" />
                            </div>
                        ))}
                    </div>

                    {/* Fade overlays */}
                    <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white dark:from-[#111111] to-transparent pointer-events-none" />
                    <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white dark:from-[#111111] to-transparent pointer-events-none" />
                </div>
            </div>

            <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
          will-change: transform;
        }
        .animate-scroll-right {
          animation: scroll-right 30s linear infinite;
          will-change: transform;
        }
      `}</style>
        </section>
    );
}

function LinkedinIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-6 fill-current">
            <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.75-1.95 4 0 4.4 2.4 4.4 5.6V21h-4v-5.6c0-1.35-.03-3.1-1.9-3.1-1.9 0-2.2 1.45-2.2 2.99V21h-4V9Z" />
        </svg>
    );
}

