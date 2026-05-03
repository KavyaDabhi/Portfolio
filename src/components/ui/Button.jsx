function Button({ href, children, variant = 'primary', className = '', download = false }) {
  const composedClassName = ['button', `button--${variant}`, className].filter(Boolean).join(' ');
  const isExternal = href.startsWith('http');

  return (
    <a
      className={composedClassName}
      href={href}
      download={download || undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      target={isExternal ? '_blank' : undefined}
    >
      <span>{children}</span>
    </a>
  );
}

export default Button;
