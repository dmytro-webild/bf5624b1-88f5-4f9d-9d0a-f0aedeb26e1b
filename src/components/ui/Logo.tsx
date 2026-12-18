interface LogoProps {
  className?: string;
  variant?: "dark" | "light" | "auto";
  showText?: boolean;
}

export function WebnoxLogo({ className = "h-7 w-auto", variant = "dark", showText = true }: LogoProps) {
  const logoSrc = "https://storage.googleapis.com/webild/users/user_3N5hrMw571SZPYsZNsw2FvgCAq1/uploaded-1797571996317-4rvwd5dc.png";

  return (
    <div className="flex items-center gap-2.5 inline-flex">
      {/* Official WEBNOX logo image with transparent background blend */}
      <img
        src={logoSrc}
        alt="Webnox Studios Official Logo"
        className={`${className} object-contain transition-transform duration-200 ${
          variant === "dark"
            ? "invert mix-blend-screen"
            : variant === "light"
              ? "mix-blend-multiply"
              : "dark:invert dark:mix-blend-screen mix-blend-multiply"
        }`}
      />
      {showText && (
        <span className="font-medium text-white font-(family-name:--font-heading) text-xl md:text-2xl tracking-tight">
          Studios
        </span>
      )}
    </div>
  );
}

export default WebnoxLogo;
