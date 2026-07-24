export function getUserInitials(name?: string | null): string {
  const trimmedName = name?.trim();

  if (!trimmedName) {
    return "U";
  }

  const words = trimmedName.split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return "U";
  }

  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }

  return words[0].slice(0, 2).toUpperCase();
}
