export interface SteamBRPrice {
  finalFormatted: string;
  initialFormatted: string;
  discountPercent: number;
}

export async function fetchSteamBRPrice(steamAppID?: string): Promise<SteamBRPrice | null> {
  if (!steamAppID || steamAppID === '0') return null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(
      `https://store.steampowered.com/api/appdetails?appids=${encodeURIComponent(
        steamAppID
      )}&cc=br&l=portuguese&filters=price_overview`,
      {
        headers: { 'User-Agent': 'PromoCraft/1.0' },
        signal: controller.signal,
        next: { revalidate: 600 }, // Cache 10 min
      }
    );
    clearTimeout(timer);

    if (!res.ok) return null;
    const data = await res.json();
    const entry = data?.[steamAppID];
    if (!entry?.success || !entry?.data?.price_overview) return null;

    const po = entry.data.price_overview;
    return {
      finalFormatted: po.final_formatted,
      initialFormatted: po.initial_formatted,
      discountPercent: po.discount_percent ?? 0,
    };
  } catch {
    return null;
  }
}

export async function fetchSteamBRPricesBatch(appIds: string[]): Promise<Record<string, string>> {
  const uniqueIds = Array.from(new Set(appIds.filter((id) => id && id !== '0'))).slice(0, 32);
  if (uniqueIds.length === 0) return {};

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(
      `https://store.steampowered.com/api/appdetails?appids=${uniqueIds.join(',')}&cc=br&l=portuguese&filters=price_overview`,
      {
        headers: { 'User-Agent': 'PromoCraft/1.0' },
        signal: controller.signal,
        next: { revalidate: 600 },
      }
    );
    clearTimeout(timer);

    if (!res.ok) return {};
    const data = await res.json();
    const result: Record<string, string> = {};

    for (const id of uniqueIds) {
      const formatted = data?.[id]?.data?.price_overview?.final_formatted;
      if (formatted) {
        result[id] = formatted;
      }
    }
    return result;
  } catch {
    return {};
  }
}
