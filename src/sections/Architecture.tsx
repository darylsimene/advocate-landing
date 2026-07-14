// src/sections/About.tsx

export default function Architecture() {
    return (
        <section className="relative overflow-visible ">
            {/* <div className="absolute inset-0 z-0 bg-[linear-gradient(180deg,var(--pm800)_0%,var(--pm700)_45%,var(--pm600)_100%)]" /> */}

            <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
                <div className="absolute left-[2%] top-[33%] h-[18vw] w-[62vw] -rotate-[8deg] bg-[linear-gradient(90deg,transparent_0%,rgba(243,134,57,0.12)_12%,rgba(243,134,57,0.72)_42%,rgba(243,134,57,0.36)_68%,transparent_100%)] blur-[80px] mix-blend-screen" />
                <div className="absolute left-[8%] top-[43%] h-[14vw] w-[58vw] rotate-[5deg] bg-[linear-gradient(90deg,transparent_0%,rgba(243,134,57,0.10)_18%,rgba(243,134,57,0.58)_46%,rgba(243,134,57,0.22)_70%,transparent_100%)] blur-[95px] opacity-80 mix-blend-screen" />
                <div className="absolute left-[22%] top-[50%] h-[16vw] w-[55vw] -rotate-[4deg] bg-[linear-gradient(90deg,transparent_0%,rgba(111,29,27,0.12)_20%,rgba(111,29,27,0.62)_52%,rgba(111,29,27,0.28)_76%,transparent_100%)] blur-[100px] opacity-90 mix-blend-screen" />
                <div className="absolute right-[-4%] top-[38%] h-[18vw] w-[54vw] rotate-[-13deg] bg-[linear-gradient(90deg,transparent_0%,rgba(111,29,27,0.20)_18%,rgba(111,29,27,0.64)_50%,rgba(111,29,27,0.22)_76%,transparent_100%)] blur-[105px] opacity-85 mix-blend-screen" />
                <div className="absolute right-[8%] top-[55%] h-[16vw] w-[56vw] rotate-[7deg] bg-[linear-gradient(90deg,transparent_0%,rgba(111,29,27,0.12)_18%,rgba(111,29,27,0.48)_50%,rgba(243,134,57,0.16)_72%,transparent_100%)] blur-[110px] opacity-75 mix-blend-screen" />
                <div className="absolute left-[28%] top-[42%] h-[34vw] w-[38vw] rounded-full bg-[radial-gradient(circle,rgba(243,134,57,0.28)_0%,rgba(243,134,57,0.12)_34%,transparent_70%)] blur-[130px] opacity-80 mix-blend-screen" />
                <div className="absolute right-[16%] top-[46%] h-[36vw] w-[36vw] rounded-full bg-[radial-gradient(circle,rgba(111,29,27,0.38)_0%,rgba(111,29,27,0.16)_42%,transparent_75%)] blur-[140px] opacity-80 mix-blend-screen" />
            </div>

            <img
                src="/images/advocate-bldng.png"
                alt="Advocate Building"
                className="pointer-events-none absolute bottom-0 left-0 z-10 h-2xl w-max select-none object-cover object-left"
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
                            <span className="font-heading text-h5 text-highlight">Advocate.</span> is not just an outsourcing provider; we
                            are a strategic transmission station for global brands. Founded in the heart of Northern Mindanao, we recognized
                            that the BPO industry had become a silent machine of "seats and headsets." We chose a different frequency.
                        </p>

                        <p>
                            We are a collective of specialists dedicated to the art of professional resonance. By combining high-tier
                            infrastructure with a culture that aggressively develops leaders, we ensure that every client's message is heard
                            with surgical clarity and every employee's potential is fully amplified.
                        </p>

                        <p>
                            At <span className="font-heading text-h5 text-highlight">Advocate.</span>, we don't just manage processes. We
                            architect success.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
