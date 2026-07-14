import Button from "../components/Button";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-visible text-inverse">
            <img src="/images/milad-fakurian.png" alt="" className="absolute inset-0 h-full w-full object-cover" />

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-pm600/80 via-pm600/70 to-black/20" />

            {/* Top gradient only */}
            <div className="pointer-events-none absolute left-0 top-0 z-[1] h-[295px] w-full bg-[linear-gradient(180deg,var(--pm600)_0%,rgba(45,27,12,0.57)_52%,rgba(45,27,12,0)_100%)]" />

            {/* Bottom gradient only */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[295px] w-full bg-[linear-gradient(0deg,var(--pm600)_0%,rgba(45,27,12,0.80)_31%,rgba(45,27,12,0.57)_71%,rgba(45,27,12,0)_100%)]" />

            {/* Hero */}
            <div className="relative z-10 pt-24">
                <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-8">
                    <div className="max-w-xl">
                        <h1 className="font-heading text-h1 text-highlight">Performance That Resonates</h1>

                        <p className="mt-6 font-body text-body-md leading-relaxed text-nt200">
                            Advocate is a premier BPO partner delivering surgical precision in customer experience and back-office solutions.
                            We don't just handle calls; we amplify your brand's promise.
                        </p>

                        <div className="mt-10 flex gap-5">
                            <Button variant="secondary">Get In Touch</Button>

                            <Button variant="tertiary">Explore Our Solutions</Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
