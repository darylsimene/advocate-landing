const footerColumns = [
    {
        title: "Company",
        links: ["About Us", "Contact Us", "Leadership"],
    },
    {
        title: "Connect",
        links: ["LinkedIn", "Facebook", "Instagram", "TikTok"],
    },
    {
        title: "Solutions",
        links: ["Retail Uplink", "Fintech Relay", "HealthLink"],
    },
    {
        title: "Careers",
        links: ["Lead Growth", "EDP Program", "Current Openings"],
    },
];

const footerLocations = [
    {
        title: "USA (Strategic Growth)",
        address: (
            <>
                Advocate. North America One World Trade Center, Suite 8500
                <br />
                New York, NY 10007
            </>
        ),
        phone: "+1 (212) 555-0198",
        href: "tel:+12125550198",
    },
    {
        title: "PHILIPPINES (Global Operations Hub)",
        address: (
            <>
                Advocate. Sovereign Center Lvl 12, Gateway Tower, Limketkai Center
                <br />
                Cagayan de Oro City, Misamis Oriental 9000
            </>
        ),
        phone: "+63 (088) 855-Advocate",
        href: "tel:+6308885523862283",
    },
    {
        title: "UNITED KINGDOM (European Relay)",
        address: (
            <>
                Advocate. EMEA The Shard, 32 London Bridge St
                <br />
                London SE1 9SG, United Kingdom
            </>
        ),
        phone: "+44 20 7946 0123",
        href: "tel:+442079460123",
    },
];

function FooterDivider({ className = "" }: { className?: string }) {
    return (
        <div className={`w-full px-10 py-2 ${className}`}>
            <div className="h-px w-full bg-nt100/25" />
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="relative z-20 w-full bg-[#1b0c04] px-8 py-14 text-nt100">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-16 lg:grid-cols-[420px_1fr]">
                    <div>
                        <h2 className="font-heading text-h5 text-highlight">Advocate.</h2>

                        <p className="mt-4 max-w-[390px] font-body text-body-sm leading-relaxed text-nt100">
                            Architecting the future of BPO through surgical precision and human resonance. We amplify global brands from our
                            sovereign operations hub in Northern Mindanao.
                        </p>

                        <p className="mt-4 font-body text-body-sm font-semibold italic text-highlight">Your Voice, Amplified.</p>

                        <FooterDivider className="my-4 max-w-[420px]" />

                        <div className="space-y-7">
                            {footerLocations.map((location) => (
                                <div key={location.title}>
                                    <h3 className="font-heading text-h5 text-highlight">{location.title}</h3>

                                    <p className="mt-3 font-body text-body-sm leading-relaxed text-nt100">
                                        {location.address}
                                        <br />
                                        <a
                                            href={location.href}
                                            className="text-hl200 transition duration-200 ease-out hover:text-highlight hover:text-shadow-[1px_1px_7px_rgba(255,122,55,0.8)]"
                                        >
                                            {location.phone}
                                        </a>
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
                            {footerColumns.map((column) => (
                                <div key={column.title}>
                                    <h3 className="font-heading text-h5 text-highlight">{column.title}</h3>

                                    <div className="mt-4 flex flex-col gap-4">
                                        {column.links.map((link) => (
                                            <a
                                                key={link}
                                                href="#"
                                                className="font-body text-body-sm text-nt100 transition duration-200 ease-out hover:text-highlight hover:text-shadow-[1px_1px_7px_rgba(255,122,55,0.8)]"
                                            >
                                                {link}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <div>
                                <h3 className="font-heading text-h5 text-highlight">Live Status</h3>

                                <div className="mt-4 flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full bg-green-500" />
                                    <p className="font-body text-body-sm text-nt100">All Towers are LIVE</p>
                                </div>

                                <p className="mt-6 font-body text-body-sm text-nt100">Uptime: 99.99%</p>
                                <p className="mt-4 font-body text-body-sm text-nt100">Latency: 12ms</p>
                            </div>
                        </div>

                        <div className="mt-16 flex w-full flex-wrap items-center justify-center gap-12">
                            <img src="/images/footer-aws.png" alt="AWS Partner" className="h-[150px] w-auto object-contain" />
                            <img src="/images/footer-aicpa.png" alt="AICPA SOC 2" className="h-[150px] w-auto object-contain" />
                            <img src="/images/footer-pci.png" alt="PCI DSS Certified" className="h-[150px] w-auto object-contain" />
                        </div>
                    </div>
                </div>

                <FooterDivider className="mt-10" />

                <p className="mt-2 font-body text-body-sm text-nt100">© 2026 Advocate. BPO Solutions. Designed with Precision in CDO.</p>
            </div>
        </footer>
    );
}
