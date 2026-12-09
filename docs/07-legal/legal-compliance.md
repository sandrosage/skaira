# Legal & Compliance

> **Disclaimer:** Technical checklist, not legal advice. Have a lawyer review the Impressum, Datenschutzerklärung, AGB/contract templates and AI disclosures before launch.

## Impressum (GbR)

Legal basis: **§ 5 DDG** (Digitale-Dienste-Gesetz, replaced § 5 TMG in 2024). For editorial content (insights/blog): § 18 Abs. 2 MStV.

- [ ] Name of the company: "Sage-und-Krüger GbR" (or "eGbR" if registered). The brand **SKAIRA** may be used on the site, but the Impressum must show the legal entity, e.g. "SKAIRA ist eine Marke der Sage-und-Krüger GbR"
- [ ] Trademark check for SKAIRA done before launch (DPMA/EUIPO, classes 35/42); optional word-mark registration (see [brand](../02-offering/brand.md#before-launch))
- [ ] **Full names of all partners (Gesellschafter)**. For a GbR, the partners must be named, and representation rules stated (who represents the GbR)
- [ ] Postal address (summonable address, no P.O. box)
- [ ] Email address and a second fast contact channel (phone recommended)
- [ ] If registered in the **Gesellschaftsregister** (since MoPeG, 01.01.2024): register court and number
- [ ] USt-IdNr. if available (or Wirtschafts-ID)
- [ ] Person responsible for editorial content (§ 18 Abs. 2 MStV) for the insights section
- [ ] Consumer dispute resolution statement (§ 36 VSBG): only required for companies with more than 10 employees that deal with consumers; usually not applicable for a B2B GbR, but a voluntary "nicht bereit/verpflichtet" sentence is common
- [ ] Do **not** add the old EU ODR platform link (the platform was discontinued in 2025)

Implementation: data from the central config (`content/site.ts`), footer link on every page.

## Datenschutzerklärung

Art. 13 DSGVO. Must reflect services actually in use:

- [ ] Controller: the GbR and its partners, contact
- [ ] Hosting (server logs, retention)
- [ ] Contact form and email (Art. 6 Abs. 1 lit. b / f DSGVO)
- [ ] Booking tool
- [ ] Analytics (cookieless; what is measured)
- [ ] Bot protection service
- [ ] **AI demos and assistant**: purpose, LLM provider (name, location, transfer mechanism), what is sent (chat messages), whether and how long anything is stored, that no personal data should be entered, provider retention terms
- [ ] Rate limiting (IP processing, short retention, legitimate interest)
- [ ] Error tracking/observability (if it can contain IPs)
- [ ] Data subject rights, right to complain to supervisory authority
- [ ] Third-country transfers: DPF certification / SCCs where applicable

**Processing agreements (AVV/DPA, Art. 28 DSGVO)**:

| Service | Purpose | Location | DPA |
|---------|---------|----------|-----|
| `TBD` | Hosting | | ☐ |
| `TBD` | LLM provider | | ☐ |
| `TBD` | Database / Redis | | ☐ |
| `TBD` | Email | | ☐ |
| `TBD` | Booking | | ☐ |
| `TBD` | Analytics | | ☐ |
| `TBD` | Captcha | | ☐ |

Also: Verzeichnis von Verarbeitungstätigkeiten (record of processing activities) for the website.

## Cookies & consent

§ 25 TDDDG + DSGVO.

- Goal: **no consent banner** by using only strictly necessary storage (session ID for the demo chat is functionally necessary for the requested service; verify) and cookieless analytics.
- Third-party embeds (booking widget, YouTube, maps) only after consent or as plain links.
- Self-hosted fonts.

## EU AI Act

Regulation (EU) 2024/1689. Relevant for **our website** and as **consulting content**.

- **Transparency (Art. 50):** AI systems that interact with people must inform them that they are interacting with an AI, unless obvious. The obligations apply from **2 August 2026**, so they apply at our launch. Check the latest status (the EU "digital omnibus" proposals discussed adjustments to some timelines). → Disclosure in every chat widget + `/ki-transparenz` page.
- **AI literacy (Art. 4, since 2 February 2025):** providers and deployers must ensure sufficient AI literacy of their staff. This applies to us, and it is a sellable service (KI-Schulung).
- **Risk classes:** our demos (ordering, FAQ, damage reports) are not high-risk. Explicitly avoid showcasing high-risk uses such as creditworthiness assessment of natural persons (tenant screening; Annex III).
- **Client projects:** each project includes a short AI Act classification and documentation of our role (provider vs. deployer).

## Forms

- Legal basis for contact requests is usually Art. 6 Abs. 1 lit. b/f DSGVO → **privacy notice with link**, not a mandatory consent checkbox. Use consent checkboxes only where consent is the legal basis (e.g. newsletter).
- Collect only necessary fields (data minimisation).

## Pricing & B2B

- If only B2B: state clearly ("Unser Angebot richtet sich ausschließlich an Unternehmer im Sinne von § 14 BGB"); show net prices plus VAT.
- If consumers are addressed (B2C): gross prices (PAngV), withdrawal rights for distance contracts, more consumer-protection duties.
- Kleinunternehmerregelung (§ 19 UStG), if used: note on invoices/prices.

## Accessibility (BFSG)

The Barrierefreiheitsstärkungsgesetz (in force since 28.06.2025) covers certain consumer services, including e-commerce. A B2B service website without online contract conclusion with consumers is most likely out of scope, and micro-enterprises (< 10 staff and ≤ € 2 million turnover) are exempt for services. Verify with legal; build to WCAG 2.2 AA anyway.

## Contracts & business documents (outside the website, but needed)

- [ ] AGB / general terms for B2B services
- [ ] Contract templates: consulting, project (Werkvertrag vs. Dienstvertrag), maintenance/SLA
- [ ] AVV template for clients (when we process client data, e.g. in hosted solutions)
- [ ] IP/code ownership and licensing terms
- [ ] Liability limitation; professional liability insurance (IT-Haftpflicht)

## Content rights

- [ ] Demo brands are fictional; no real company names, logos or people
- [ ] Stock images, icons, fonts licensed and documented
- [ ] Client logos/references only with written consent
- [ ] Partner photos: own rights
