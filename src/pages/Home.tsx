import Button from "../components/Button";
import Footer from "../components/Footer";
import ComparisonSection, { CheckIcon } from "../sections/ComparisonSection";

const reasons = [
    {
        title: "Sovereign Infrastructure",
        description: "Our operations are housed in state of the art facilities as we like to ensure 100% Always-On reliability.",
        image: "/images/why-01.png",
        className: "lg:pt-0",
    },
    {
        title: "Acoustic Quality",
        description:
            "We focus on the Voice. Our agents are trained in cultural nuance and linguistic precision, ensuring your customers feel heard, not just handled.",
        image: "/images/why-02.png",
        className: "lg:pt-32",
    },
    {
        title: "Surgical Analytics",
        description:
            "We provide deep-dive reporting on every KPI. We don't hide data; we amplify it so you can make informed business decisions.",
        image: "/images/why-03.png",
        className: "lg:pt-0",
    },
];

const industries = [
    {
        title: "E-Commerce & Retail",
        description: "Omnichannel support across Voice, Email, and Chat. We turn every interaction into a brand-building moment.",
        image: "/images/industries-01.png",
        className: "min-h-[300px] lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:min-h-0",
    },
    {
        title: "Healthcare & HealthTech",
        description:
            "Data entry, content moderation, and administrative support designed to let your core team focus on growth while we handle the heavy lifting.",
        image: "/images/industries-02.png",
        className: "min-h-[220px] lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:min-h-0",
    },
    {
        title: "FinTech & Financial Services",
        description: "Tier 1 and Tier 2 troubleshooting delivered by tech-literate professionals who solve problems with surgical speed.",
        image: "/images/industries-03.png",
        className: "min-h-[300px] lg:col-start-1 lg:row-start-3 lg:row-span-2 lg:min-h-0",
    },
    {
        title: "Media & Entertainment",
        description: "Scalable support for platform integrity and global audience reach.",
        image: "/images/industries-04.png",
        className: "min-h-[300px] lg:col-start-2 lg:row-start-2 lg:row-span-3 lg:min-h-0",
    },
    {
        title: "SaaS & Emerging Tech",
        description: "Tier 1 and Tier 2 technical troubleshooting for users who expect immediate, expert solutions.",
        image: "/images/industries-05.png",
        className: "min-h-[220px] lg:col-start-3 lg:row-start-2 lg:min-h-0",
    },
    {
        title: "Logistics & Supply Chain",
        description: "Real-time coordination and tracking to keep global operations moving without static.",
        image: "/images/industries-06.png",
        className: "min-h-[220px] lg:col-start-3 lg:row-start-3 lg:row-span-2 lg:min-h-0",
    },
];

const capabilities = [
    "Surgical back-office solutions and content moderation.",
    "Full performance and developmental analytics.",
    "Compliance-certified operations (HIPAA, PCI-DSS).",
    "A culture that proactively builds future Team Leaders.",
];

const chorusItems = [
    {
        title: "Career Architecting",
        description: "We don’t hire agents; we build future Team Leads through active mentorship.",
        icon: "/images/career_architecting.svg",
    },
    {
        title: "Sovereign Culture",
        description: "A premium workspace where you are treated as a professional, not a seat number.",
        icon: "/images/sovereign-culture.svg",
    },
    {
        title: "Performance Amplified",
        description: "High-tier compensation and HMO that actually reflects your expert value.",
        icon: "/images/perf-amplified.svg",
    },
    {
        title: "Community Resonance",
        description: "A high-energy floor where individual wins are celebrated by the whole team.",
        icon: "/images/comm-resonance.svg",
    },
];

export default function Home() {
    return (
        <main className="min-h-screen overflow-x-clip bg-pm600">
            <div className="relative min-h-screen overflow-visible ">
                <img src="/images/milad-fakurian.png" alt="" className="absolute inset-0 h-full w-full object-cover" />

                <div className="absolute inset-0 bg-linear-to-r from-pm600/80 via-pm600/70 to-black/20" />

                <div className="pointer-events-none absolute left-0 top-0 z-[1] h-[295px] w-full bg-[linear-gradient(180deg,var(--pm600)_0%,rgba(45,27,12,0.57)_52%,rgba(45,27,12,0)_100%)]" />

                <div className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[295px] w-full bg-[linear-gradient(0deg,var(--pm600)_0%,rgba(45,27,12,0.80)_31%,rgba(45,27,12,0.57)_71%,rgba(45,27,12,0)_100%)]" />

                <div className="relative z-10 pt-24">
                    <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-8">
                        <div className="max-w-xl">
                            <h1 className="font-heading text-h1 text-highlight">Performance That Resonates</h1>

                            <p className="mt-6 font-body text-body-md leading-relaxed text-nt200">
                                Advocate is a premier BPO partner delivering surgical precision in customer experience and back-office
                                solutions. We don't just handle calls; we amplify your brand's promise.
                            </p>

                            <div className="mt-10 flex gap-5">
                                <Button variant="secondary">Get In Touch</Button>

                                <Button variant="tertiary">Explore Our Solutions</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <div className="relative  overflow-x-clip overflow-y-visible"> */}
            <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
                <div className="absolute left-[2%] top-[18%] h-[18vw] w-[62vw] -rotate-[8deg] bg-[linear-gradient(90deg,transparent_0%,rgba(243,134,57,0.12)_12%,rgba(243,134,57,0.72)_42%,rgba(243,134,57,0.36)_68%,transparent_100%)] blur-[80px] mix-blend-screen" />
                <div className="absolute left-[8%] top-[25%] h-[14vw] w-[58vw] rotate-[5deg] bg-[linear-gradient(90deg,transparent_0%,rgba(243,134,57,0.10)_18%,rgba(243,134,57,0.58)_46%,rgba(243,134,57,0.22)_70%,transparent_100%)] blur-[95px] opacity-80 mix-blend-screen" />
                <div className="absolute left-[22%] top-[33%] h-[16vw] w-[55vw] -rotate-[4deg] bg-[linear-gradient(90deg,transparent_0%,rgba(111,29,27,0.12)_20%,rgba(111,29,27,0.62)_52%,rgba(111,29,27,0.28)_76%,transparent_100%)] blur-[100px] opacity-90 mix-blend-screen" />
                <div className="absolute right-[-4%] top-[23%] h-[18vw] w-[54vw] rotate-[-13deg] bg-[linear-gradient(90deg,transparent_0%,rgba(111,29,27,0.20)_18%,rgba(111,29,27,0.64)_50%,rgba(111,29,27,0.22)_76%,transparent_100%)] blur-[105px] opacity-85 mix-blend-screen" />
                <div className="absolute right-[8%] top-[43%] h-[16vw] w-[56vw] rotate-[7deg] bg-[linear-gradient(90deg,transparent_0%,rgba(111,29,27,0.12)_18%,rgba(111,29,27,0.48)_50%,rgba(243,134,57,0.16)_72%,transparent_100%)] blur-[110px] opacity-75 mix-blend-screen" />
                <div className="absolute left-[28%] top-[30%] h-[38vw] w-[42vw] rounded-full bg-[radial-gradient(circle,rgba(243,134,57,0.28)_0%,rgba(243,134,57,0.12)_34%,transparent_70%)] blur-[130px] opacity-80 mix-blend-screen" />
                <div className="absolute right-[16%] top-[37%] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(111,29,27,0.38)_0%,rgba(111,29,27,0.16)_42%,transparent_75%)] blur-[140px] opacity-80 mix-blend-screen" />
            </div>

            <section className="relative overflow-visible">
                <img
                    src="/images/advocate-bldng.png"
                    alt="Advocate Building"
                    className="pointer-events-none absolute bottom-0 left-0 z-10 h-2xl w-max select-none object-cover object-left"
                    style={{
                        maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
                        WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
                    }}
                />

                <div className="relative z-30 mx-auto flex min-h-screen max-w-7xl items-center justify-end px-8">
                    <div className="w-full max-w-[440px]">
                        <h2 className="font-heading text-h2 text-highlight text-center">
                            The Architecture
                            <br />
                            of Advocacy.
                        </h2>

                        <div className="mt-14 space-y-8 text-justify font-body text-body-md leading-relaxed text-nt100">
                            <p>
                                <span className="font-heading text-h5 text-highlight">Advocate.</span> is not just an outsourcing provider;
                                we are a strategic transmission station for global brands. Founded in the heart of Northern Mindanao, we
                                recognized that the BPO industry had become a silent machine of "seats and headsets." We chose a different
                                frequency.
                            </p>

                            <p>
                                We are a collective of specialists dedicated to the art of professional resonance. By combining high-tier
                                infrastructure with a culture that aggressively develops leaders, we ensure that every client's message is
                                heard with surgical clarity and every employee's potential is fully amplified.
                            </p>

                            <p>
                                At <span className="font-heading text-h5 text-highlight">Advocate.</span>, we don't just manage processes.
                                We architect success.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative z-20 overflow-visible px-8 py-24">
                {/* <div className="pointer-events-none absolute inset-x-0 -top-[390px] z-0 h-[860px] overflow-hidden"></div> */}

                <div className="relative z-10 mx-auto max-w-7xl">
                    <h2 className="text-center font-heading text-h1 text-highlight">Why Advocate.?</h2>

                    <div className="mx-auto mt-6 h-px max-w-180 bg-linear-to-r from-transparent via-nt400/70 to-transparent" />

                    <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-12">
                        {reasons.map((reason) => (
                            <article key={reason.title} className={`flex flex-col gap-3 ${reason.className}`}>
                                <h3 className="font-heading text-h3 text-hl300">{reason.title}</h3>
                                <p className="font-body text-body-md leading-relaxed text-nt100">{reason.description}</p>
                                <img src={reason.image} alt={reason.title} className="mt-1 h-[345px] w-full object-cover" />
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative z-20 overflow-visible px-8 py-24 ">
                <div className="pointer-events-none absolute inset-x-0 -top-[620px] z-0 h-[900px] overflow-visible">
                    <div className="absolute left-[-05%] top-[80%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(243,134,57,0.48)_0%,rgba(243,134,57,0.24)_32%,transparent_70%)] blur-[90px] opacity-80 mix-blend-screen" />

                    <div className="absolute right-[-12%] top-[120%] h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,122,55,0.36)_0%,rgba(164,70,24,0.18)_36%,transparent_72%)] blur-[100px] opacity-75 mix-blend-screen" />

                    <div className="absolute left-[60%] top-[60%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(111,29,27,0.52)_0%,rgba(111,29,27,0.24)_34%,transparent_72%)] blur-[95px] opacity-80 mix-blend-screen" />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-[1120px]">
                    <h2 className="text-center font-heading text-h1 text-highlight">Industries We Serve</h2>

                    <div className="mx-auto mt-6 h-px max-w-180 bg-linear-to-r from-transparent via-nt400/40 to-transparent" />

                    <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[360px_360px_360px] lg:grid-rows-[170px_170px_170px_170px]">
                        {industries.map((industry) => (
                            <article
                                key={industry.title}
                                className={`group relative overflow-hidden rounded-xl border border-nt100/30 ${industry.className}`}
                            >
                                <img
                                    src={industry.image}
                                    alt={industry.title}
                                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,7,3,0.10)_0%,rgba(11,7,3,0.40)_45%,rgba(11,7,3,0.90)_100%)]" />

                                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                                    <h3 className="font-heading text-h4 text-nt100">{industry.title}</h3>
                                    <p className="mt-2 font-body text-body-sm leading-relaxed text-nt100/90">{industry.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative z-20 px-32 pb-24 pt-4 ">
                <div className="mx-auto rounded-[80px] bg-[linear-gradient(88deg,#F8D590_6.13%,#FFE7B6_101.07%)] px-10 py-10 text-pm900 shadow-[0_0_48px_rgba(255,230,167,0.12)]">
                    <div className="grid grid-cols-1 gap-5 text-center md:grid-cols-3">
                        <div className="flex flex-col items-center px-5">
                            <p className="font-heading text-display text-nt800">98%</p>
                            <h3 className="mt-2 font-heading text-h3 font-semibold text-nt800">CSAT Rating</h3>
                            <h5 className="mt-3 w-full font-body text-h5 leading-relaxed text-nt800/90">
                                Surgical precision in customer experience, consistently exceeding global quality standards.
                            </h5>
                        </div>

                        <div className="flex flex-col items-center px-5">
                            <p className="font-heading text-display text-nt800">24/7 365</p>
                            <h3 className="mt-2 font-heading text-h3 font-semibold text-nt800">Continuous Operations</h3>
                            <h5 className="mt-3 w-full font-body text-h5 leading-relaxed text-nt800/90">
                                Round-the-clock coverage designed to keep customer operations running without interruption.
                            </h5>
                        </div>

                        <div className="flex flex-col items-center px-5">
                            <p className="font-heading text-display text-nt800">10+</p>
                            <h3 className="mt-2 font-heading text-h3 font-semibold text-nt800">Verticals Supported</h3>
                            <h5 className="mt-3 w-full font-body text-h5 leading-relaxed text-nt800/90">
                                Deep domain expertise across high-stakes industries, from FinTech to HealthTech.
                            </h5>
                        </div>
                    </div>
                </div>
            </section>

            <ComparisonSection />

            <section className="relative z-20 overflow-visible px-8 py-28 ">
                <div className="pointer-events-none absolute -right-20 top-[-18%] z-0 h-225 w-225 rotate-[-41.25deg] overflow-visible opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_0%,black_48%,transparent_76%)] ">
                    <img
                        src="/textures&colors/transmission-redBlob.svg"
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full max-w-none select-none object-contain "
                    />
                </div>
                <div className="pointer-events-none absolute -bottom-60 -left-50 z-0 h-300 w-360 overflow-visible opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_0%,black_52%,transparent_78%)]  ">
                    <img
                        src="/textures&colors/transmission-yellowBlob.svg"
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full max-w-none select-none object-contain"
                    />
                </div>

                <div className="relative z-10 mx-auto max-w-5xl text-center">
                    <h2 className="font-heading text-display text-highlight">2M+ Global Brand Transmissions</h2>

                    <div className="mx-auto mt-6 h-px max-w-180 bg-linear-to-r from-transparent via-nt400/40 to-transparent" />

                    <p className="mx-auto mt-6 max-w-4xl font-body text-body-md leading-relaxed text-nt100">
                        Our core competency is surgical reliability. We are the precise uplink between your brand promise and your
                        customer’s reality. Advocate. provides the premium infrastructure, culture, and analytics that transform silent
                        processes into powerful, resonant results. When you partner with us, your global footprint is fully amplified.
                    </p>

                    <div className="mx-auto mt-12 grid max-w-4xl items-center gap-12 text-left md:grid-cols-[320px_1fr]">
                        <div className="flex justify-center">
                            <img
                                src="/images/global-transmissions.png"
                                alt="Team collaboration illustration"
                                className="h-[320px] w-auto object-contain"
                            />
                        </div>

                        <div>
                            <h3 className="font-heading text-h3 text-nt100">Strategic Capabilities</h3>

                            <div className="mt-6">
                                {capabilities.map((item) => (
                                    <div key={item} className="flex items-center gap-4 border-b border-nt100/30 py-4">
                                        <CheckIcon className="shrink-0 text-[#6FAE64]" />

                                        <p className="font-body text-body-md leading-relaxed text-nt100">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8">
                                <Button variant="secondary">Partner With Us</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-visible z-20 px-8 py-28 ">
                <div className="pointer-events-none absolute left-[-150px] top-[120px] z-0 h-[620px] w-[620px] overflow-visible">
                    <div className="absolute left-1/2 top-1/2 z-0 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,#0D0300_0%,#340C00_10%,#541400_26%,#831F00_40%,#AB2706_54%,#C82D0B_62%,#E5320F_70%,#E74F13_77%,#E97318_85%,#EA9924_92%,#FFCD84_100%)] opacity-70 blur-[120px]" />

                    <img
                        src="/textures&colors/circle-stack.svg"
                        alt=""
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 z-10 h-[620px] w-[620px] max-w-none -translate-x-1/2 -translate-y-1/2 scale-[1.50] select-none object-contain"
                    />
                </div>

                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[420px_1fr]">
                    <div className="hidden lg:block" />

                    <div className="max-w-4xl">
                        <h2 className="font-heading text-h1 text-highlight">Join the Chorus.</h2>

                        <p className="mt-6 max-w-3xl font-body text-body-md leading-relaxed text-nt100">
                            At <span className="font-heading text-h5 text-highlight">Advocate.</span>, we focus on fueling potential. Our
                            goal is to be the premier launching pad for the next generation of BPO leaders in the Philippines. By providing
                            the environment, the mentorship, and the voice, we ensure our people don&apos;t just work for a brand—they
                            represent the standard.
                        </p>

                        <div className="mt-10">
                            {chorusItems.map((item) => (
                                <div key={item.title} className="grid grid-cols-[44px_1fr] gap-5 border-b border-nt100/25 py-7 first:pt-0">
                                    <div className="flex h-11 w-11 items-start justify-center">
                                        <img src={item.icon} alt="" aria-hidden="true" className="h-9 w-9 select-none object-contain" />
                                    </div>

                                    <div>
                                        <h3 className="font-heading text-h3 text-nt100">{item.title}</h3>
                                        <p className="mt-3 font-body text-body-md leading-relaxed text-nt100">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Button variant="primary" className="mt-7 w-[234px]">
                            View Career Opportunities
                        </Button>
                    </div>
                </div>
            </section>
            <Footer />
            {/* </div> */}
        </main>
    );
}
