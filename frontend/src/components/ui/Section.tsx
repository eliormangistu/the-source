import styles from "./Section.module.scss";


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
                styles.section,
                styles[`section--${variant}`],
                styles[`section--spacing-${spacing}`],
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {children}
        </section>
    );
}