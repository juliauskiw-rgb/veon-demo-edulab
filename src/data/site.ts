// Real contact channels of the client (veon/client.json). The only external links allowed on the page.
export const PHONE_HREF = "tel:+380987110053";
export const PHONE_TEXT = "+38 098 711 00 53";
export const EMAIL = "lviveducationlab@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/lviv_educationlab/";
export const FACEBOOK = "https://www.facebook.com/EduLabLviv";
export const ADDRESS = "вул. Шпитальна, 9";
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Львів, вул. Шпитальна, 9")}`;
export const FUTURE = "Розділ у розробці";

export function mailto(subject: string, body?: string): string {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${EMAIL}?${q.join("&")}`;
}

export const NAV = [
  { href: "#languages", label: "Мови й предмети" },
  { href: "#nmt", label: "НМТ" },
  { href: "#certificates", label: "Сертифікати" },
  { href: "#camps", label: "Табори" },
  { href: "#translations", label: "Переклади" },
  { href: "#contacts", label: "Контакти" },
] as const;
