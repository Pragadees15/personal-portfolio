import { profile } from "@/data/resume";

export const dynamic = "force-static";

export function GET() {
  const [givenName, ...familyParts] = profile.name.split(" ");
  const familyName = familyParts.join(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${familyName};${givenName};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `EMAIL:${profile.email}`,
    ...profile.phones.map((p) => `TEL;TYPE=CELL:${p.href.replace("tel:", "")}`),
    `URL:https://pragadeeswaran.com`,
    "END:VCARD",
  ].filter(Boolean);

  return new Response(`${lines.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/x-vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pragadeeswaran.vcf"',
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
