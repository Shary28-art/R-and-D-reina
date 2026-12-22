type SocialIconProps = {
  className?: string;
};

export function InstagramIcon({ className = "h-4 w-4" }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5H16.7V3.9c-.3-.1-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3H10v8h3.5Z" />
    </svg>
  );
}

export function TikTokIcon({ className = "h-4 w-4" }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M16.7 3c.3 2 1.4 3.5 3.3 4.1v3.1a8.4 8.4 0 0 1-3.3-.8v6.2a5.6 5.6 0 1 1-4.8-5.5v3.2a2.5 2.5 0 1 0 1.7 2.4V3h3.1Z" />
    </svg>
  );
}
