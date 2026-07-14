const infrastructureSections = [
    {
        title: "1. Enterprise-Grade Governance",
        items: [
            {
                title: "Strict Compliance",
                description: "Fully integrated SOC 2 Type 2 and PCI-DSS Level 1 environments.",
            },
            {
                title: "Data Sovereignty",
                description:
                    "Secure VDI (Virtual Desktop Infrastructure) and end-to-end encrypted file transfers to ensure zero-leakage workflows.",
            },
            {
                title: "Surgical Precision",
                description:
                    "Weekly reporting on AHT (Average Handle Time), FCR (First Contact Resolution), and QA scores that exceed industry benchmarks.",
            },
        ],
    },
    {
        title: "2. Global Transmission & Scaling",
        items: [
            {
                title: "24/7/365 Coverage",
                description: "Following the sun across North America, EMEA, and APAC time zones with zero lag in service delivery.",
            },
            {
                title: "Elastic Capacity",
                description: "Rapid surge staffing for seasonal spikes or product launches without sacrificing agent tenure or quality.",
            },
            {
                title: "Platform Fluency",
                description: "Tool-agnostic experts proficient in Zendesk, Gorgias, Salesforce, and proprietary ERP systems.",
            },
        ],
    },
];

const metrics = [
    {
        value: "98.2%",
        description: "Average CSAT across FinTech and SaaS verticals.",
        valueClass: "text-[#FFD45E]",
        cardClass: "bg-[radial-gradient(circle_at_80%_10%,rgba(230,168,55,0.35)_0%,rgba(111,30,3,0.45)_48%,rgba(30,15,8,0.75)_100%)]",
    },
    {
        value: "<8%",
        description: "Annualized Attrition (Industry average: 30%+), ensuring your customers interact with tenured experts, not trainees.",
        valueClass: "text-[#6AFF8F]",
        cardClass: "bg-[radial-gradient(circle_at_80%_10%,rgba(38,185,73,0.35)_0%,rgba(35,70,25,0.45)_48%,rgba(30,15,8,0.75)_100%)]",
    },
    {
        value: "40%",
        description: "Average increase in customer retention for our long-term retail partners.",
        valueClass: "text-[#4BD9FF]",
        cardClass: "bg-[radial-gradient(circle_at_80%_10%,rgba(42,158,222,0.38)_0%,rgba(35,45,55,0.45)_48%,rgba(30,15,8,0.75)_100%)]",
    },
];

export default function About() {
    return (
        <main className="min-h-screen overflow-x-clip bg-pm600">
            <section className="relative min-h-screen overflow-hidden text-nt100">
                <img src="/images/about-us-hero.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />

                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,35,40,0.45)_0%,rgba(45,27,12,0.25)_45%,rgba(5,35,40,0.45)_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_45%,rgba(185,111,41,0.35)_0%,rgba(45,27,12,0.20)_35%,rgba(0,0,0,0.30)_75%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[360px] bg-[linear-gradient(0deg,var(--color-pm600)_0%,rgba(45,27,12,0.82)_42%,rgba(45,27,12,0)_100%)]" />
                <div className="absolute inset-0 bg-black/20" />

                <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-end px-8 pt-24 pb-24">
                    <div className="w-full max-w-[720px] text-right">
                        <h1 className="font-heading text-display text-highlight">Beyond the Silent Machine.</h1>

                        <div className="ml-auto mt-8 max-w-[700px] space-y-8 font-body text-body-md leading-relaxed text-nt100">
                            <p>
                                <span className="font-heading text-h5 text-highlight">Advocate.</span> was founded on a single premise: the
                                global BPO industry is broken. For too long, outsourcing has been treated as a game of &quot;seats and
                                headsets&quot;, a silent machine where quality is sacrificed for volume.
                            </p>

                            <p>
                                We chose a different frequency. Based in Cagayan de Oro, we’ve built a sovereign operations hub that
                                combines Tier 1 technical infrastructure with a culture of high-stakes precision. We don’t just handle
                                tasks; we architect the essential links between global brands and their customers.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="relative z-20 overflow-hidden bg-pm600 px-8 py-28 text-nt100">
                <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(197,73,18,0.28)_0%,rgba(111,30,3,0.22)_36%,rgba(45,27,12,0)_72%)]" />

                <div className="relative z-10 mx-auto max-w-5xl">
                    <div className="text-center">
                        <h2 className="font-heading text-h2 text-highlight">Precision Infrastructure. Surgical Results.</h2>

                        <p className="mx-auto mt-5 max-w-2xl font-body text-body-md leading-relaxed text-nt100">
                            We don&apos;t just &quot;support&quot; your business; we optimize it using a data-driven uplink.
                            <br />
                            Our operations are built on three pillars of technical excellence:
                        </p>
                    </div>

                    <div className="mt-20 space-y-16">
                        {infrastructureSections.map((section) => (
                            <div key={section.title}>
                                <h3 className="font-heading text-h3 text-nt100">{section.title}</h3>

                                <div className="mt-8 space-y-6">
                                    {section.items.map((item) => (
                                        <div key={item.title}>
                                            <h4 className="font-heading text-h4 text-highlight">{item.title}</h4>
                                            <p className="mt-2 font-body text-body-md leading-relaxed text-nt100">{item.description}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mx-auto mt-12 h-px w-4/5 bg-nt100/25" />
                            </div>
                        ))}

                        <div>
                            <h3 className="font-heading text-h3 text-nt100">3. Quantified Resonance (The Metrics)</h3>

                            <div className="mt-8 grid gap-12 text-center md:grid-cols-3">
                                {metrics.map((metric) => (
                                    <div key={metric.value} className="flex flex-col items-center">
                                        <div
                                            className={`flex h-[150px] w-[150px] items-center justify-center rounded-2xl border border-nt100/10 ${metric.cardClass}`}
                                        >
                                            <p className={`font-heading text-h2 ${metric.valueClass}`}>{metric.value}</p>
                                        </div>

                                        <p className="mt-6 max-w-[260px] font-body text-body-md leading-relaxed text-nt100">
                                            {metric.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
