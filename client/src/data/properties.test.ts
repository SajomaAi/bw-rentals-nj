import { describe, expect, it } from "vitest";
import { CONTACT_INFO, HERO_IMAGE_URL, PROPERTIES, getPropertyById } from "./properties";
import { getAssistantReply } from "./assistant";

describe("BW Rentals NJ property data & bilingual assistant", () => {
  it("lists East Windsor first and Robbinsville second", () => {
    expect(PROPERTIES[0].id).toBe("east-windsor");
    expect(PROPERTIES[1].id).toBe("robbinsville");
  });

  it("lists Robbinsville at $3,300/month and East Windsor at $5,500/month", () => {
    const robb = getPropertyById("robbinsville");
    const ew = getPropertyById("east-windsor");

    expect(robb).toBeDefined();
    expect(ew).toBeDefined();
    expect(robb?.priceNumber).toBe(3300);
    expect(robb?.priceFormatted).toBe("$3,300");
    expect(ew?.priceNumber).toBe(5500);
    expect(ew?.priceFormatted).toBe("$5,500");
  });

  it("contains no stale pricing ($3,600 / $6,000) or outdated October 2026 copy", () => {
    const serialized = JSON.stringify(PROPERTIES);
    expect(serialized).not.toContain("3,600");
    expect(serialized).not.toContain("6,000");
    expect(serialized).not.toContain("October 1, 2026");
    expect(serialized).not.toContain("3-month");
    expect(serialized).not.toContain("3 meses");
    expect(serialized.toLowerCase()).not.toContain("basement");
    expect(serialized.toLowerCase()).not.toContain("upscale");
    expect(serialized.toLowerCase()).not.toContain("family-ready");
    expect(HERO_IMAGE_URL).toBe("/images/hero-nj.webp");
  });

  it("enforces no-pets at Robbinsville, standalone no-occupants note at East Windsor, and nearby attractions", () => {
    const ew = getPropertyById("east-windsor")!;
    const robb = getPropertyById("robbinsville")!;

    expect(robb.petFriendly).toBe(false);
    expect(robb.copy.en.petsShort).toBe("No pets allowed");
    expect(robb.copy.es.petsShort).toBe("No se permiten mascotas");

    expect(ew.copy.en.ownerNote.toLowerCase()).toContain("no other occupants");
    expect(ew.copy.en.ownerNote.toLowerCase()).toContain("separate");

    const ewCommute = ew.copy.en.commuteHighlights.join(" ");
    expect(ewCommute).toContain("Peddie School");
    expect(ewCommute).toContain("Princeton University");
    expect(ewCommute).toContain("Six Flags");
    expect(ewCommute).toContain("Beaches");

    const petsReply = getAssistantReply("Are pets allowed?", "en");
    expect(petsReply).toContain("No pets allowed");
    expect(petsReply.toLowerCase()).toContain("service and assistance animals");

    // East Windsor top 5 bento gallery leads with exterior, kitchen, fireplace living room, bedroom, backyard
    expect(ew.photos[0]).toContain("photo_AQAD5AtrG7ujmEV9_faaa22a1.jpg");
    expect(ew.photos[1]).toContain("photo_AQAD7wtrG7ujmEV-_929d6b96.jpg");
    expect(ew.photos[2]).toContain("photo_AQAD9wtrG7ujmEV-_d7675170.jpg");
    expect(ew.photos[3]).toContain("photo_AQAD6AtrG7ujmEV-_2b392510.jpg");
    expect(ew.photos[4]).toContain("photo_AQAD9QtrG7ujmEV-_6f76ac59.jpg");

    const nearbyReply = getAssistantReply("What is near the houses?", "en");
    expect(nearbyReply).toContain("Peddie School");
    expect(nearbyReply).toContain("Six Flags");
    expect(nearbyReply).toContain("Beaches");
    expect(nearbyReply).toContain("Universities");
  });

  it("sets stay length to 1+ Months for both Robbinsville and East Windsor", () => {
    for (const property of PROPERTIES) {
      expect(property.minMonths).toBe(1);
      expect(property.copy.en.leaseShort).toContain("1+ Months");
      expect(property.copy.es.leaseShort).toContain("1+ Meses");
    }

    const enLease = getAssistantReply("What is the minimum stay length?", "en");
    expect(enLease).toContain("1+ months");
    expect(enLease).not.toContain("3-month");

    const esLease = getAssistantReply("¿Cuál es el contrato mínimo?", "es");
    expect(esLease).toContain("1+ meses");
    expect(esLease).not.toContain("3 meses");
  });

  it("preserves real CloudFront photo galleries and Web3Forms lead configuration", () => {
    const robbPhotos = getPropertyById("robbinsville")?.photos ?? [];
    expect(robbPhotos).toHaveLength(5);
    expect(robbPhotos.every((src) => src.startsWith("/images/robbinsville/"))).toBe(true);
    expect(getPropertyById("east-windsor")?.photos.length).toBeGreaterThanOrEqual(20);
    expect(CONTACT_INFO.web3formsKey).toBe("57cab8ef-de49-4219-9218-ee6257ebc8f6");
    expect(CONTACT_INFO.phoneDisplay).toBe("609.638.2850");
    expect(CONTACT_INFO.email).toBe("bw_rentals@yahoo.com");
  });

  it("returns updated pricing and policy answers in both English and Spanish", () => {
    const enPrice = getAssistantReply("How much is rent?", "en");
    expect(enPrice).toContain("$3,300");
    expect(enPrice).toContain("$5,500");

    const esPrice = getAssistantReply("¿Cuánto cuesta la renta?", "es");
    expect(esPrice).toContain("$3,300");
    expect(esPrice).toContain("$5,500");

    const pets = getAssistantReply("Are pets allowed?", "en");
    expect(pets).toContain("$300/month for 1–2 pets");
    expect(pets).toContain("$500/month for 3–4 pets");
  });
});
