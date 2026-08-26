import type { ContentItem } from "@/schemas/content-types";

/**
 * Returns one truthful, family-specific record for compact content indexes.
 * This replaces decorative card numbering with information that helps a
 * visitor decide whether the destination is relevant.
 */
export function compactContentRecord(item: ContentItem): string {
  switch (item.type) {
    case "service":
      return item.service.serviceType;
    case "sector":
      return item.sector.buildingType;
    case "location":
      return item.location.city;
    case "guide":
      return `${item.readingMinutes} menit`;
    case "project":
      return String(item.project.year);
    case "landing":
      return "Konsultasi proyek";
    case "page":
      return item.updatedAt ?? item.publishedAt ?? "Dokumen";
  }
}
