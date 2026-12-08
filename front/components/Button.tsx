import Link from "next/link";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
};

const styles: Record<ButtonVariant, string> = {
  primary: "bg-accent-gradient text-on-accent",
  secondary:
    "border border-border text-accent-violet hover:border-accent-violet",
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-full px-5 py-2.5 font-semibold transition-transform hover:-translate-y-0.5 ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}