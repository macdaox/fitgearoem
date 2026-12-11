import parsePhoneNumber, { getCountries, getCountryCallingCode } from "libphonenumber-js/min";

const regionNames = new Intl.DisplayNames("en", { type: "region" });

export const phoneRegions = getCountries().map((id) => ({
  id,
  name: regionNames.of(id) ?? id,
  code: `+${getCountryCallingCode(id)}`
})).sort((a, b) => a.name.localeCompare(b.name, "en"));

export function findPhoneRegions(query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  if (/^\+?\d*$/.test(term)) {
    const code = term.startsWith("+") ? term : `+${term}`;
    return phoneRegions.filter((region) => region.code.startsWith(code))
      .sort((a, b) => Number(b.code === code) - Number(a.code === code));
  }
  return phoneRegions.filter((region) => region.id.toLowerCase() === term || region.name.toLowerCase().includes(term));
}

export function normalizeInquiryPhone(
  value: string,
  selection: string
): { whatsapp: string; country: string } | { error: string } {
  if (!value.trim()) return { whatsapp: "", country: "" };

  const term = selection.trim();
  const explicit = phoneRegions.find((region) => region.id === term.toUpperCase() || region.name.toLowerCase() === term.toLowerCase());
  const code = /^\+?\d{1,3}$/.test(term) ? `+${term.replace(/^\+/, "")}` : "";
  const matches = code ? phoneRegions.filter((region) => region.code === code) : [];
  const region = explicit ?? (matches.length === 1 ? matches[0] : undefined);
  const input = value.trim().replace(/^00(?=\d)/, "+");

  if (!input.startsWith("+") && !region && !matches.length) {
    return { error: "Enter a country calling code or include it in your WhatsApp number." };
  }

  const phone = parsePhoneNumber(input, {
    defaultCountry: region?.id,
    defaultCallingCode: matches.length > 1 ? code.slice(1) : undefined,
    extract: false
  });
  if (!phone?.isPossible() || phone.ext) {
    return { error: "Enter a valid WhatsApp number." };
  }

  const detected = phoneRegions.find((option) => option.id === phone.country);
  const callingCode = `+${phone.countryCallingCode}`;
  if (region && (region.code !== callingCode || (detected && detected.id !== region.id))) {
    return { error: "The WhatsApp number does not match the selected country or region." };
  }
  if (code && code !== callingCode) {
    return { error: "The WhatsApp number does not match the entered calling code." };
  }

  const country = detected ?? region;
  if (!country) {
    return { error: "Select the country or region for your WhatsApp number." };
  }

  return { whatsapp: phone.number, country: country.name };
}
