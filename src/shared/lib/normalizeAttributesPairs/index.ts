export const normalizeAttributePairs = (attributes: any[] | null | undefined): [string, string][] => {
  if (!Array.isArray(attributes) || attributes.length === 0) {
    return [];
  }

  return attributes.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];

    // Формат 1: { name/title/key: "Состояние", value: "Новый" }
    const label = item.name ?? item.title ?? item.key;
    if (label && item.value !== undefined && item.value !== null) {
      const valStr = Array.isArray(item.value) ? item.value.join(', ') : String(item.value);
      return valStr.trim() ? [[String(label), valStr]] : [];
    }

    // Формат 2: { "Состояние": "Новый" }
    return Object.entries(item)
      .filter(([, val]) => val !== null && val !== undefined && String(val).trim() !== '')
      .map(([key, val]) => [key, Array.isArray(val) ? val.join(', ') : String(val)] as [string, string]);
  });
};

export const isConditionPair = ([key, val]: [string, string]) => {
  const k = key.toLowerCase().replace(':', '').trim();
  const v = val.toLowerCase().trim();
  return k === 'состояние' || k === 'state' || v === 'новое' || v === 'новый' || v === 'б/у';
};
