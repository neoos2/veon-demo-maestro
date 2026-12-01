// Contacts and channels: only from veon/client.json (company.contacts, socials with status confirmed)
// and messenger URLs exactly as in the HTML of the client's site.
export const phones = [
  { tel: "+380673152337", label: "+38 067 315 23 37" },
  { tel: "+380975211177", label: "+38 097 521 11 77" },
] as const;
export const email = "info@maestro.com.ua";
export const hours = "ПН–ПТ 09:30–17:30";
export const hoursFull = "ПН–ПТ 09:30–17:30, СБ–НД вихідні";
export const address = "вул. Василя Верховинця, 12, Київ";

const subject = "Запит комерційної пропозиції";
const body = [
  "Добрий день!",
  "",
  "Прошу надіслати комерційну пропозицію.",
  "",
  "Обладнання або модель:",
  "Кількість:",
  "Назва закладу:",
  "Місто:",
  "Форма закупівлі (пряма чи Prozorro):",
  "Телефон для зв'язку:",
  "",
].join("\n");
export const mailtoKp = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const messengers = [
  { name: "Viber", href: "viber://add?number=+380673152337", icon: "viber" },
  { name: "Telegram", href: "https://t.me/+380673152337", icon: "telegram" },
  { name: "WhatsApp", href: "https://api.whatsapp.com/send?phone=+380673152337", icon: "whatsapp" },
] as const;

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/maestro__medical/" },
  { name: "Facebook", href: "https://www.facebook.com/maestromedical/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCbZJAChwJFrhWxBI8ge0R-Q" },
  { name: "TikTok @maestro.medical", href: "https://www.tiktok.com/@maestro.medical" },
  { name: "TikTok @maestromedical", href: "https://www.tiktok.com/@maestromedical" },
] as const;

export const note = "Розділ у розробці";
