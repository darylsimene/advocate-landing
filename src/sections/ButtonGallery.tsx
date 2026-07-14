import Button, { type ButtonSize, type ButtonState, type ButtonVariant } from "../components/Button";

type ButtonExample = {
    title: string;
    description: string;
    variant: ButtonVariant;
    state: ButtonState;
    size: ButtonSize;
    label: string;
    nodeId: string;
};

const buttonVariants: ButtonExample[] = [
    {
        title: "Primary / Small / Default",
        description: "Compact primary button",
        variant: "primary",
        state: "default",
        size: "small",
        label: "Partner With Us",
        nodeId: "1:13",
    },
    {
        title: "Primary / Small / Hovered",
        description: "Hovered compact primary button",
        variant: "primary",
        state: "hovered",
        size: "small",
        label: "Partner With Us",
        nodeId: "1:15",
    },
    {
        title: "Primary / Default / Default",
        description: "Default primary button",
        variant: "primary",
        state: "default",
        size: "default",
        label: "Partner With Us",
        nodeId: "1:17",
    },
    {
        title: "Primary / Default / Hovered",
        description: "Hovered primary button",
        variant: "primary",
        state: "hovered",
        size: "default",
        label: "Partner With Us",
        nodeId: "1:19",
    },
    {
        title: "Secondary / Default",
        description: "Secondary button with warm gradient",
        variant: "secondary",
        state: "default",
        size: "default",
        label: "Partner With Us",
        nodeId: "1:29",
    },
    {
        title: "Secondary / Hovered",
        description: "Hovered secondary button",
        variant: "secondary",
        state: "hovered",
        size: "default",
        label: "Partner With Us",
        nodeId: "1:31",
    },
    {
        title: "Tertiary / Default",
        description: "Soft glass-style tertiary button",
        variant: "tertiary",
        state: "default",
        size: "default",
        label: "Explore Our Solutions",
        nodeId: "1:21",
    },
    {
        title: "Tertiary / Hovered",
        description: "Hovered glass-style tertiary button",
        variant: "tertiary",
        state: "hovered",
        size: "default",
        label: "Explore Our Solutions",
        nodeId: "1:23",
    },
    {
        title: "Ghost / Default",
        description: "Minimal button with transparent background",
        variant: "ghost",
        state: "default",
        size: "default",
        label: "Apply",
        nodeId: "1:25",
    },
    {
        title: "Ghost / Hovered",
        description: "Hovered ghost button with glow text",
        variant: "ghost",
        state: "hovered",
        size: "default",
        label: "Apply",
        nodeId: "1:27",
    },
];

export default function ButtonGallery() {
    return (
        <section className="bg-bg px-8 py-16 text-text">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10">
                    <p className="mb-3 font-body text-body-sm uppercase tracking-[0.24em] text-nt400">Figma Designs</p>
                    <h2 className="font-heading text-h3 text-heading">Button system for the landing page</h2>
                    <p className="mt-4 max-w-2xl font-body text-body-md leading-relaxed text-nt600">
                        These 10 button variants match the Figma design artifacts and are now available as reusable UI controls across the
                        site.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {buttonVariants.map(({ title, description, variant, state, size, label, nodeId }) => (
                        <article
                            key={nodeId}
                            data-node-id={nodeId}
                            className="rounded-[8px] border border-[rgba(0,0,0,0.06)] bg-white/80 p-6 shadow-[0_24px_60px_rgba(31,19,11,0.08)] backdrop-blur-[10px]"
                        >
                            <p className="mb-4 font-body text-body-sm font-semibold text-nt700">{title}</p>
                            <div className="mb-4 font-body text-body-sm text-nt500">{description}</div>
                            <div className="flex min-h-24 items-center justify-center rounded-[8px] bg-[#1d120c] p-6">
                                <Button variant={variant} state={state} size={size}>
                                    {label}
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
