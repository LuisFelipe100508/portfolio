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
    "border border-border text-accent-secondary hover:border-accent-secondary",
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-full px-5 py-2.5 font-semibold transition duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}