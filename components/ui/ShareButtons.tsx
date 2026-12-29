"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";

type ShareButtonsProps = {
  url: string;
  title: string;
  article?: boolean;
};

export default function ShareButtons({ url, title, article = false }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const openShareWindow = (shareUrl: string) => {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=720,height=560");
  };

  const copyLink = async () => {
    const link = article ? url : window.location.href || url;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      return; // Nothing was copied, so nothing to confirm.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const telegram = `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`;
  const vk = `https://vk.com/share.php?url=${encodedUrl}`;

  if (article) {
    const channels = [
      {
        label: "ВКонтакте", href: vk,
        icon: <path d="M1 5h4.2c.4 4.4 2.4 7.3 4.1 8V5h4v4.6c2.4-.2 4.2-2.8 4.9-4.6h4.2a13.6 13.6 0 0 1-5.3 7 14.3 14.3 0 0 1 5.9 7h-4.6c-.9-2-2.6-4.4-5.1-4.7V19C5.7 19 1.7 14 1 5Z" />,
      },
      {
        label: "Одноклассники", href: `https://connect.ok.ru/offer?url=${encodedUrl}`,
        icon: <g fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round">
          <circle cx="12" cy="6" r="3.6" />
          <path d="M6.5 12q5.5 3.6 11 0M12 14v2m-4.5 5 4.5-5 4.5 5" />
        </g>,
      },
      {
        label: "Telegram", href: telegram,
        icon: <path d="M2 11 21 3q2-.7 1.5 1.6l-3.2 15.1q-.4 1.8-2 1L12 17l-3 2.6.4-5.1L19 6.4 7 13.8l-5-1.6q-1.6-.6 0-1.2Z" />,
      },
      {
        label: "WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
        icon: <path fillRule="evenodd" d="M12 2a10 10 0 1 1-4.9 18.7L2 22l1.4-5A10 10 0 0 1 12 2Zm-3.5 5Q6 8.6 7.4 11.6q2 4.2 6.8 5.4 2.7.5 3.3-2.1l-3-1.7-1.3 1.4q-2.6-1.2-3.7-3.7l1.3-1.4L9.5 7Z" />,
      },
    ];
    return (
      <div role="group" aria-label="Поделиться статьёй" className="mt-4 flex flex-wrap gap-2">
        {channels.map(({ label, href, icon }) => (
          <button key={label} type="button" aria-label={`Поделиться в ${label}`} title={label}
            onClick={() => openShareWindow(href)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>{icon}</svg>
          </button>
        ))}
        <button type="button" onClick={copyLink} aria-live="polite" title="Скопировать ссылку">
          {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
          <span className="sr-only">{copied ? "Ссылка скопирована" : "Скопировать ссылку"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        className={buttonStyles({ size: "compact" })}
        onClick={() => openShareWindow(telegram)}
      >
        Telegram
      </button>
      <button
        type="button"
        className={buttonStyles({ variant: "secondary", size: "compact" })}
        onClick={() => openShareWindow(vk)}
      >
        VK
      </button>
      <button
        type="button"
        className={buttonStyles({ variant: "ghost", size: "compact" })}
        onClick={copyLink}
      >
        {copied ? "Скопировано ✓" : "Скопировать ссылку"}
      </button>
    </div>
  );
}
