export function getCalEmbedUrl() {
  const explicitEmbed = process.env.CAL_EMBED_URL?.trim();

  if (explicitEmbed) {
    return explicitEmbed;
  }

  const bookingUrl = process.env.NEXT_PUBLIC_CAL_BOOKING_URL?.trim();

  if (!bookingUrl) {
    return null;
  }

  const separator = bookingUrl.includes("?") ? "&" : "?";

  return `${bookingUrl}${separator}embed=true`;
}

export function getCalBookingUrl() {
  return process.env.NEXT_PUBLIC_CAL_BOOKING_URL?.trim() || null;
}
