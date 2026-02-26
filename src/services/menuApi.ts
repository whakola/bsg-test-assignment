import type { MenuItem } from "@/src/types/menu";

const MENU_CONFIG_URL =
  "https://www.boerse-stuttgart.de/de-de/api/bsg-feature-navigation/MenuConfiguration/GetConfiguration";

const FALLBACK_MENU: MenuItem[] = [
  {
    id: "market-overview",
    label: "Marktübersicht",
    url: "https://www.boerse-stuttgart.de/de-de/",
  },
  {
    id: "events",
    label: "Events",
    url: "https://www.boerse-stuttgart.de/de-de/anlegerclub/events/",
  },
];

function toId(label: string, index: number, parentId?: string): string {
  const slug =
    label
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "") || "item";
  return parentId ? `${parentId}-${slug}-${index}` : `${slug}-${index}`;
}

function parseItems(raw: unknown, parentId?: string): MenuItem[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter(
      (item): item is Record<string, unknown> =>
        typeof item === "object" && item !== null,
    )
    .map((item, i) => {
      const label =
        typeof item.menuLabel === "string" ? item.menuLabel.trim() : "";
      const id = toId(label || "item", i, parentId);
      const url = typeof item.url === "string" ? item.url.trim() : undefined;
      const children = Array.isArray(item.menuItems)
        ? parseItems(item.menuItems, id)
        : undefined;

      return {
        id,
        label: label || "Menu item",
        ...(url && { url }),
        ...(children?.length && { children }),
      };
    });
}

export async function fetchMenu(): Promise<MenuItem[]> {
  try {
    const res = await fetch(MENU_CONFIG_URL);
    if (!res.ok) return FALLBACK_MENU;

    const json = (await res.json()) as Record<string, unknown>;
    const items = parseItems(json.menuItems);
    return items.length > 0 ? items : FALLBACK_MENU;
  } catch {
    return FALLBACK_MENU;
  }
}
