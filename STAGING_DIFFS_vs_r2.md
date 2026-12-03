# site_build_r3_staging differences from site_build_r2
Only these files differ; no visible page copy changed.
- robots.txt: staging = "User-agent: * / Disallow: /" (no Sitemap line). r2 keeps Allow: / and the civicascentai.com sitemap line, untouched.
- vercel.json (new): adds X-Robots-Tag: noindex, nofollow, noarchive on all responses.
- STAGING_DIFFS_vs_r2.md (new, this file).
- sitemap.xml is unchanged and still lists civicascentai.com URLs; the noindex header and robots Disallow cover staging.
- site-config.json unchanged: class.status "unset", empty date/time, empty Teams join_url/meeting_id/passcode.
- Module 3, Module 4, Advanced Practice I and II are NOT in this build.
