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
