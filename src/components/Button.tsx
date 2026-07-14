export type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost";
export type ButtonState = "default" | "hovered";
export type ButtonSize = "default" | "small";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    state?: ButtonState;
    size?: ButtonSize;
    className?: string;
}

const baseClasses =
    "inline-flex box-border items-center justify-center font-body text-body-md leading-[1.5] tracking-[0] transition duration-200 ease-out whitespace-nowrap";

const buttonTextClasses: Record<ButtonVariant, string> = {
    primary: "font-normal",
    secondary: "font-semibold",
    tertiary: "font-normal",
    ghost: "font-normal",
};

const buttonTextColorClasses: Record<ButtonVariant, Record<ButtonState, string>> = {
    primary: {
        default: "text-highlight",
        hovered: "text-highlight",
    },
    secondary: {
        default: "text-inverse",
        hovered: "text-nt800",
    },
    tertiary: {
        default: "text-highlight",
        hovered: "text-highlight",
    },
    ghost: {
        default: "text-inverse",
        hovered: "text-highlight",
    },
};

const buttonStyles: Record<ButtonVariant, Record<ButtonState, Record<ButtonSize, string>>> = {
    primary: {
        default: {
            default:
                "h-[56px] w-[156px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-87.0784274582461deg,rgba(205,165,41,0.4)_14.063%,rgba(197,73,18,0.4)_33.346%,rgba(164,45,8,0.4)_65.588%,rgba(111,30,3,0.4)_90.488%)] px-[20px] py-[16px]",
            small: "h-[40px] w-[140px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-86.33114431746455deg,rgba(205,165,41,0.4)_14.063%,rgba(197,73,18,0.4)_33.346%,rgba(164,45,8,0.4)_65.588%,rgba(111,30,3,0.4)_90.488%)] px-[12px] py-[8px]",
        },
        hovered: {
            default:
                "h-[56px] w-[156px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-87.0784274582461deg,rgba(205,165,41,0.8)_14.063%,rgba(197,73,18,0.8)_33.346%,rgba(164,45,8,0.8)_65.588%,rgba(111,30,3,0.8)_90.488%)] px-[20px] py-[16px]",
            small: "h-[40px] w-[140px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-86.33114431746455deg,rgba(205,165,41,0.8)_14.063%,rgba(197,73,18,0.8)_33.346%,rgba(164,45,8,0.8)_65.588%,rgba(111,30,3,0.8)_90.488%)] px-[12px] py-[8px]",
        },
    },
    secondary: {
        default: {
            default:
                "h-[56px] min-h-[40px] w-[300px] rounded-[12px] border border-[rgba(231,200,122,0.6)] bg-[linear-gradient(219.77218102561568deg,rgb(230,168,55)_7.1242%,rgb(185,111,41)_94.689%)] px-[20px] py-[16px]",
            small: "border border-[rgba(231,200,122,0.6)] bg-[linear-gradient(219.77218102561568deg,rgb(230,168,55)_7.1242%,rgb(185,111,41)_94.689%)] px-[12px] py-[8px] rounded-[12px]",
        },
        hovered: {
            default:
                "h-[58.017px] min-h-[40px] w-[300.37px] rounded-[12px] border border-[#f2812a] bg-[linear-gradient(219.77218102561568deg,rgb(255,218,150)_7.1242%,rgb(206,119,38)_94.689%)] px-[20px] py-[16px] drop-shadow-[1px_1px_4.1px_rgba(255,183,88,0.8)]",
            small: "border border-[#f2812a] drop-shadow-[1px_1px_4.1px_rgba(255,183,88,0.8)] bg-[linear-gradient(219.77218102561568deg,rgb(255,218,150)_7.1242%,rgb(206,119,38)_94.689%)] px-[12px] py-[8px] rounded-[12px]",
        },
    },
    tertiary: {
        default: {
            default:
                "h-[56px] w-[200px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-77.98067003977036deg,rgba(247,192,146,0.12)_20.326%,rgba(201,139,87,0.08)_78.698%)] px-[20px] py-[16px] backdrop-blur-[7.5px]",
            small: "backdrop-blur-[7.5px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-77.98067003977036deg,rgba(247,192,146,0.12)_20.326%,rgba(201,139,87,0.08)_78.698%)] px-[12px] py-[8px] rounded-[12px]",
        },
        hovered: {
            default:
                "h-[56px] w-[200px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-77.98067003977036deg,rgba(247,192,146,0.5)_20.326%,rgba(201,139,87,0.3)_78.698%)] px-[20px] py-[16px] backdrop-blur-[7.5px]",
            small: "backdrop-blur-[7.5px] border border-[rgba(255,255,255,0.2)] bg-[linear-gradient(-77.98067003977036deg,rgba(247,192,146,0.5)_20.326%,rgba(201,139,87,0.3)_78.698%)] px-[12px] py-[8px] rounded-[12px]",
        },
    },
    ghost: {
        default: {
            default: "h-[40px] w-[99px] rounded-[6px] bg-transparent px-[24px] py-[12px]",
            small: "h-[40px] w-[99px] rounded-[6px] bg-transparent px-[24px] py-[12px]",
        },
        hovered: {
            default: "h-[40px] w-[99px] rounded-[6px] bg-transparent px-[24px] py-[12px] text-shadow-[1px_1px_7px_rgba(255,122,55,0.8)]",
            small: "h-[40px] w-[99px] rounded-[6px] bg-transparent px-[24px] py-[12px] text-shadow-[1px_1px_7px_rgba(255,122,55,0.8)]",
        },
    },
};

const buttonInteractiveStyles: Record<ButtonVariant, Record<ButtonSize, string>> = {
    primary: {
        default:
            "hover:bg-[linear-gradient(-87.0784274582461deg,rgba(205,165,41,0.8)_14.063%,rgba(197,73,18,0.8)_33.346%,rgba(164,45,8,0.8)_65.588%,rgba(111,30,3,0.8)_90.488%)] active:scale-95",
        small: "hover:bg-[linear-gradient(-86.33114431746455deg,rgba(205,165,41,0.8)_14.063%,rgba(197,73,18,0.8)_33.346%,rgba(164,45,8,0.8)_65.588%,rgba(111,30,3,0.8)_90.488%)] active:scale-95",
    },
    secondary: {
        default:
            "hover:border-[#f2812a] hover:drop-shadow-[1px_1px_4.1px_rgba(255,183,88,0.8)] hover:bg-[linear-gradient(219.77218102561568deg,rgb(255,218,150)_7.1242%,rgb(206,119,38)_94.689%)] hover:text-[#2d1b0c] active:scale-95",
        small: "hover:border-[#f2812a] hover:drop-shadow-[1px_1px_4.1px_rgba(255,183,88,0.8)] hover:bg-[linear-gradient(219.77218102561568deg,rgb(255,218,150)_7.1242%,rgb(206,119,38)_94.689%)] hover:text-[#2d1b0c] active:scale-95",
    },
    tertiary: {
        default:
            "hover:bg-[linear-gradient(-77.98067003977036deg,rgba(247,192,146,0.5)_20.326%,rgba(201,139,87,0.3)_78.698%)] active:scale-95",
        small: "hover:bg-[linear-gradient(-77.98067003977036deg,rgba(247,192,146,0.5)_20.326%,rgba(201,139,87,0.3)_78.698%)] active:scale-95",
    },
    ghost: {
        default: "hover:text-highlight hover:text-shadow-[1px_1px_7px_rgba(255,122,55,0.8)] active:scale-95",
        small: "hover:text-highlight hover:text-shadow-[1px_1px_7px_rgba(255,122,55,0.8)] active:scale-95",
    },
};

function cn(...classes: Array<string | undefined>) {
    return classes.filter(Boolean).join(" ");
}

export default function Button({ variant = "primary", state = "default", size = "default", className, children, style, ...props }: ButtonProps) {
    const variantClass = buttonStyles[variant]?.[state]?.[size] ?? buttonStyles.primary.default.default;
    const interactiveClass = state === "default" ? buttonInteractiveStyles[variant][size] : "active:scale-95";
    const textClass = buttonTextClasses[variant] ?? buttonTextClasses.primary;
    const textColorClass = buttonTextColorClasses[variant]?.[state] ?? buttonTextColorClasses.primary.default;

    return (
        <button
            type="button"
            className={cn(baseClasses, textClass, textColorClass, variantClass, interactiveClass, className)}
            style={{ fontVariationSettings: "\"opsz\" 14", ...style }}
            {...props}
        >
            {children}
        </button>
    );
}
