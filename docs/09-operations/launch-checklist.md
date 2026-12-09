# Launch Checklist

## T-2 weeks

- [ ] All MVP pages final (copy, images, partner photos)
- [ ] Lunch order demo passes evals and abuse tests; budget caps configured
- [ ] Legal review done (Impressum, Datenschutz, KI-Transparenz)
- [ ] DPAs signed with all processors (hosting, LLM provider, DB, email, booking, analytics, captcha)
- [ ] QA checklist complete ([testing-qa.md](testing-qa.md))
- [ ] LinkedIn launch post + demo video prepared

## T-1 day

- [ ] Production env vars and secrets set; LLM budget limits active (also set provider-side spend limits)
- [ ] Contact form and booking tested on production config
- [ ] DNS TTL lowered

## Launch day

- [ ] Deploy production; DNS switch
- [ ] HTTPS valid; redirects work
- [ ] `robots.txt` allows crawling; `noindex` removed from production (kept on demo sites if so decided)
- [ ] Sitemap submitted (Google Search Console, Bing)
- [ ] Each form and each demo tested once on production
- [ ] Analytics receiving events
- [ ] Monitoring and cost alerts active
- [ ] Publish LinkedIn post

## First 4 weeks

- [ ] Daily glance at LLM cost and demo abuse metrics (first week)
- [ ] Review Search Console coverage and queries
- [ ] Collect feedback from first visitors/prospects; adjust copy
- [ ] Plan Phase 5 (Hausverwaltung showcase)
