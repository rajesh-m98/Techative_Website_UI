"use client";

import React from "react";

type ProtectedEmailLinkProps = {
  className?: string;
  user?: string;
  domain?: string;
  children?: React.ReactNode;
};

/**
 * Renders a clickable email contact button without exposing plain-text email
 * addresses or static `mailto:` attributes in SSR HTML for scraper bots.
 */
export default function ProtectedEmailLink({
  className = "",
  user = "info",
  domain = "techative.in",
  children,
}: ProtectedEmailLinkProps) {
  const handleClick = () => {
    const scheme = ["mai", "lto:"].join("");
    window.location.href = `${scheme}${user}${String.fromCharCode(64)}${domain}`;
  };

  if (children) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label="Send email to Techative team"
        className={`text-left cursor-pointer ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      data-u={user}
      data-d={domain}
      aria-label="Send email to Techative team"
      className={`lp-mail-mask cursor-pointer ${className}`}
    />
  );
}
