// src/components/ComparisonSection.tsx

type ComparisonValue =
    | "$"
    | "$$"
    | "$$$$"
    | "TOTAL"
    | "No"
    | "NO! 100+ Agent Minimum"
    | "YES!"
    | "Yes"
    | "(kind of)"
    | "15 Days"
    | "30 days"
    | "60 days"
    | "110%"
    | "75%"
    | "45%"
    | "25%"
    | "check"
    | "check-2"
    | "check-white"
    | "check-2-white"
    | "wrong";

type ComparisonRow = {
    feature: string;
    advocate: ComparisonValue;
    inHouse: ComparisonValue;
    freelancers: ComparisonValue;
    largeBpos: ComparisonValue;
};

const comparisonRows: ComparisonRow[] = [
    {
        feature: "Cost Per Agent / Month",
        advocate: "$$",
        inHouse: "$$$$",
        freelancers: "$",
        largeBpos: "$$$$",
    },
    {
        feature: "SMB SaaS + eComm Focus",
        advocate: "TOTAL",
        inHouse: "No",
        freelancers: "No",
        largeBpos: "NO! 100+ Agent Minimum",
    },
    {
        feature: "Customer Satisfaction",
        advocate: "check-2",
        inHouse: "check-white",
        freelancers: "wrong",
        largeBpos: "check-2-white",
    },
    {
        feature: "Scalable as needed",
        advocate: "YES!",
        inHouse: "(kind of)",
        freelancers: "No",
        largeBpos: "Yes",
    },
    {
        feature: "Reporting Analytics",
        advocate: "check",
        inHouse: "wrong",
        freelancers: "wrong",
        largeBpos: "check-white",
    },
    {
        feature: "Onboarding speed",
        advocate: "15 Days",
        inHouse: "30 days",
        freelancers: "60 days",
        largeBpos: "60 days",
    },
    {
        feature: "Agent Retention",
        advocate: "110%",
        inHouse: "75%",
        freelancers: "45%",
        largeBpos: "25%",
    },
];

function DollarIcon({ className = "" }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none" className={className}>
            <path
                d="M12.5 0C5.59587 0 0 5.59641 0 12.5C0 19.4036 5.59587 25 12.5 25C19.4041 25 25 19.403 25 12.5C25 5.59696 19.4036 0 12.5 0ZM13.2567 18.0681V19.5151C13.2567 19.7409 13.081 19.9051 12.8547 19.9051H11.8902C11.6639 19.9051 11.4817 19.7409 11.4817 19.5151V18.1954C10.5939 18.1552 9.69853 17.9659 9.02074 17.708C8.65355 17.5688 8.44902 17.1755 8.54639 16.7947L8.7036 16.1822C8.75854 15.9673 8.90215 15.7878 9.09853 15.6871C9.2949 15.5849 9.52555 15.5745 9.73171 15.6534C10.3774 15.9031 11.1401 16.0848 11.9544 16.0848C12.9912 16.0848 13.7011 15.6844 13.7011 14.9566C13.7011 14.2652 13.119 13.8284 11.7722 13.3731C9.82528 12.7181 8.49199 11.8086 8.49199 10.0434C8.49199 8.44249 9.62509 7.187 11.5622 6.80458V5.4849C11.5622 5.25915 11.7553 5.05679 11.9816 5.05679H12.9461C13.1724 5.05679 13.3383 5.25915 13.3383 5.4849V6.67675C14.1852 6.71319 14.7967 6.83885 15.308 7.00531C15.6948 7.13151 15.9232 7.53677 15.8215 7.9317L15.6833 8.48003C15.6295 8.68891 15.4913 8.86625 15.302 8.96851C15.1127 9.07078 14.8891 9.08928 14.6846 9.0191C14.22 8.85972 13.6141 8.71502 12.846 8.71502C11.6634 8.71502 11.281 9.22473 11.281 9.73443C11.281 10.335 11.9179 10.7169 13.4645 11.2994C15.6295 12.0637 16.4993 13.0646 16.4993 14.7015C16.4988 16.3209 15.3548 17.7048 13.2567 18.0681Z"
                fill="currentColor"
            />
        </svg>
    );
}

export function CheckIcon({ className = "" }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none" className={className}>
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12.5045 1.56885C18.5441 1.56885 23.442 6.46682 23.442 12.5064C23.442 18.546 18.5441 23.444 12.5045 23.444C6.46487 23.444 1.56689 18.546 1.56689 12.5064C1.56689 6.46682 6.46487 1.56885 12.5045 1.56885ZM10.2331 16.059L7.55535 13.379C7.09915 12.9225 7.09906 12.1782 7.55535 11.7218C8.01174 11.2655 8.75943 11.2683 9.2125 11.7218L11.1003 13.6111L15.7966 8.91482C16.253 8.45843 16.9974 8.45843 17.4537 8.91482C17.9101 9.37112 17.9095 10.1162 17.4537 10.572L11.9276 16.0981C11.4718 16.5539 10.7267 16.5545 10.2704 16.0981C10.2576 16.0853 10.2452 16.0723 10.2331 16.059Z"
                fill="currentColor"
            />
        </svg>
    );
}

function WrongIcon({ className = "" }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none" className={className}>
            <path
                d="M24.78 4.04785L20.9519 0.219727C20.6589 -0.0732422 20.1839 -0.0732422 19.8906 0.219727L12.5 7.61113L5.10894 0.220117C4.81597 -0.0728515 4.34097 -0.0728515 4.04761 0.220117L0.219482 4.04824C-0.0734863 4.34121 -0.0734863 4.81621 0.219482 5.10957L7.61089 12.5002L0.219873 19.8912C-0.0730957 20.1842 -0.0730957 20.6592 0.219873 20.9525L4.048 24.7807C4.34097 25.0736 4.81597 25.0736 5.10933 24.7807L12.5 17.3893L19.891 24.7803C20.1839 25.0732 20.6589 25.0732 20.9523 24.7803L24.7804 20.9521C25.0734 20.6592 25.0734 20.1842 24.7804 19.8908L17.389 12.5002L24.78 5.10918C25.0734 4.8166 25.0734 4.34121 24.78 4.04785Z"
                fill="currentColor"
            />
        </svg>
    );
}

function IconStack({ type, count, color }: { type: "dollar" | "check"; count: number; color: string }) {
    return (
        <span className="inline-flex items-center justify-center gap-1">
            {Array.from({ length: count }).map((_, index) =>
                type === "dollar" ? <DollarIcon key={index} className={color} /> : <CheckIcon key={index} className={color} />,
            )}
        </span>
    );
}

function ComparisonCellValue({ value }: { value: ComparisonValue }) {
    if (value === "$") return <DollarIcon className="text-nt100" />;
    if (value === "$$") return <IconStack type="dollar" count={2} color="text-[#52634F]" />;
    if (value === "$$$$") return <IconStack type="dollar" count={4} color="text-nt100" />;
    if (value === "check") return <CheckIcon className="text-[#6FAE64]" />;
    if (value === "check-2") return <IconStack type="check" count={2} color="text-[#6FAE64]" />;
    if (value === "check-white") return <CheckIcon className="text-nt100" />;
    if (value === "check-2-white") return <IconStack type="check" count={2} color="text-nt100" />;
    if (value === "wrong") return <WrongIcon className="text-[#F74354]" />;

    return <span className={value === "(kind of)" ? "italic" : ""}>{value}</span>;
}

export default function ComparisonSection() {
    return (
        <section className="relative z-40 px-8 pb-32 pt-10 text-inverse">
            <div className="mx-auto max-w-[1220px] pt-5">
                <div className="grid min-w-[1120px] grid-cols-[240px_240px_1fr_1fr_1fr] items-stretch">
                    <div className="flex items-start px-4 pt-10 font-heading text-h4 text-nt300/70">Features</div>

                    <div className="relative z-40 rounded-t-[28px] bg-[linear-gradient(88deg,#F8D590_6.13%,#FFE7B6_101.07%)] px-2 pb-6 pt-10 text-center text-pm900">
                        <div className="absolute left-1/2 -top-5 z-20 -translate-x-1/2 rounded-lg border border-black/0 bg-[rgba(104,66,40,0.50)] px-7 py-2 font-body text-caption font-bold text-nt100 backdrop-blur-[6.85px]">
                            OUR SERVICE
                        </div>
                        <h3 className="font-heading text-h2 text-pm900">Advocate.</h3>
                    </div>

                    <div className="flex items-start justify-center px-4 pt-10 text-center font-heading text-h4 text-nt100">
                        In-House Team
                    </div>

                    <div className="flex items-start justify-center px-4 pt-10 text-center font-heading text-h4 text-nt100">
                        Mom & Pops Shops
                    </div>

                    <div className="flex items-start justify-center px-4 pt-10 text-center font-heading text-h4 text-nt100">Large BPOs</div>

                    {comparisonRows.map((row, index) => (
                        <div key={row.feature} className="contents">
                            <div
                                className={`flex min-h-[72px] items-center border-b border-nt100/30 px-4 font-body text-body-md font-semibold text-nt100 ${index === 0 ? "border-t" : ""}`}
                            >
                                {row.feature}
                            </div>

                            <div
                                className={`flex min-h-[72px] items-center justify-center bg-[linear-gradient(88deg,#F8D590_6.13%,#FFE7B6_101.07%)] px-4 text-center font-heading text-h4 text-pm900 ${index === comparisonRows.length - 1 ? "rounded-b-[28px]" : ""}`}
                            >
                                <ComparisonCellValue value={row.advocate} />
                            </div>

                            <div
                                className={`flex min-h-[72px] items-center justify-center border-b border-nt100/30 px-4 text-center font-body text-body-md font-semibold text-nt100 ${index === 0 ? "border-t" : ""}`}
                            >
                                <ComparisonCellValue value={row.inHouse} />
                            </div>

                            <div
                                className={`flex min-h-[72px] items-center justify-center border-b border-nt100/30 px-4 text-center font-body text-body-md font-semibold text-nt100 ${index === 0 ? "border-t" : ""}`}
                            >
                                <ComparisonCellValue value={row.freelancers} />
                            </div>

                            <div
                                className={`flex min-h-[72px] items-center justify-center border-b border-nt100/30 px-4 text-center font-body text-body-md font-semibold text-nt100 ${index === 0 ? "border-t" : ""}`}
                            >
                                <ComparisonCellValue value={row.largeBpos} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
