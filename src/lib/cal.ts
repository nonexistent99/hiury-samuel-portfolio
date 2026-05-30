const DEFAULT_CAL_BOOKING_URL = "https://cal.com/deuxziin-off-6jd2mm/30min";

export function getCalEmbedUrl() {
  const explicitEmbed = process.env.CAL_EMBED_URL?.trim();

  if (explicitEmbed) {
    return explicitEmbed;
  }

  const bookingUrl = getCalBookingUrl();

  if (!bookingUrl) {
    return null;
  }

  try {
    const url = new URL(bookingUrl);
    url.searchParams.set("embed", "true");
    url.searchParams.set("theme", "dark");

    return url.toString();
  } catch {
    const separator = bookingUrl.includes("?") ? "&" : "?";

    return `${bookingUrl}${separator}embed=true&theme=dark`;
  }
}

export function getCalBookingUrl() {
  return process.env.NEXT_PUBLIC_CAL_BOOKING_URL?.trim() || DEFAULT_CAL_BOOKING_URL;
}
