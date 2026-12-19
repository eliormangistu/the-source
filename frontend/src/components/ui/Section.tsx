import "@/styles/components/ui/_section.scss";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "wide" | "full";
    spacing?: "none" | "small" | "medium" | "large";
}

export default function Section({
    children,
    className,
    variant = "default",
    spacing = "large",
}: SectionProps) {
    return (
        <section
            className={[
                "section",
                `section--${variant}`,
                `section--spacing-${spacing}`,
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {children}
        </section>
    );
}