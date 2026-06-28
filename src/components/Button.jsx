import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  href,
  to,
  onClick,
  className = "",
  type = "button",
  target,
  rel,
  style,
  ...rest
}) {
  const classes = [
    "btn",
    variant === "primary" && "btn-primary",
    variant === "secondary" && "btn-secondary",
    variant === "ghost" && "btn-ghost",
    variant === "icon" && "btn-icon",
    size === "sm" && "btn-sm",
    size === "lg" && "btn-lg",
    className,
  ].filter(Boolean).join(" ");

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="btn-icon-slot">{icon}</span>}
      {children && <span className="btn-label">{children}</span>}
      {icon && iconPosition === "right" && <span className="btn-icon-slot">{icon}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} style={style} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} style={style} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} style={style} {...rest}>
      {content}
    </button>
  );
}
