import { siTelegram } from 'simple-icons';

export const TelegramIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" role="img" aria-label="Telegram" className={className} fill="currentColor">
    <path d={siTelegram.path} />
  </svg>
);
