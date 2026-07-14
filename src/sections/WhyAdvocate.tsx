// src/sections/WhyAdvocate.tsx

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

export default function WhyAdvocate() {
    return (
        <section className="relative overflow-hidden px-8 py-24 text-inverse">
            <div className="relative z-10 mx-auto max-w-7xl">
                <h2 className="text-center font-heading text-h1 text-highlight">Why Advocate.?</h2>

                <div className="mx-auto mt-6 h-px max-w-180 bg-linear-to-r from-transparent via-nt400/40 to-transparent" />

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
    );
}
