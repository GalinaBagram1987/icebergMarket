import { boolean } from 'zod';

export const parsedIdsString = (raw: string): string[] => {
  const trimmed = raw.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed.map(String).filter(boolean) : [];
    } catch (error) {
      return [];
    }
  }

  return trimmed
    .split(',')
    .map((id) => id.trim())
    .filter(boolean);
};
