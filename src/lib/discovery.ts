import { PRAYERS } from '../data/prayers';
import { DEITIES } from '../data/deities';
import { FESTIVALS } from '../data/festivals';
import { GUIDES } from '../data/guides';
import { SITE_CONFIG } from '../data/site';
import { SITE_LOCALES, localizedPath } from '../data/locales';
import { resolveSitePrefix } from './url';
import { getSitemapShards } from './sitemaps';

function textResponse(body: string, contentType = 'text/plain; charset=utf-8'): Response {
  return new Response(body, { headers: { 'Content-Type': contentType } });
}

export function buildRobotsTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  return textResponse(
    [
      'User-agent: *',
      'Allow: /',
      '',
      'User-agent: Googlebot',
      'Allow: /',
      '',
      'User-agent: Bingbot',
      'Allow: /',
      '',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      '',
      'User-agent: ChatGPT-User',
      'Allow: /',
      '',
      'User-agent: PerplexityBot',
      'Allow: /',
      '',
      'User-agent: GPTBot',
      'Disallow: /',
      '',
      'User-agent: ClaudeBot',
      'Disallow: /',
      '',
      'User-agent: Google-Extended',
      'Disallow: /',
      '',
      'User-agent: Applebot-Extended',
      'Disallow: /',
      '',
      'User-agent: CCBot',
      'Disallow: /',
      '',
      '# Content-Signal: search=yes, ai-input=yes, ai-train=no',
      `Sitemap: ${prefix}/sitemap.xml`,
    ].join('\n')
  );
}

export function buildRobotsAiTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  return textResponse(
    [
      `# AI Retrieval Policy for ${SITE_CONFIG.brandName}`,
      '# Search indexing and real-time grounded citation: Allowed',
      '# Bulk model training scraping: Disallowed',
      'Content-Signal: search=yes, ai-input=yes, ai-train=no',
      '',
      'Allow: OAI-SearchBot, ChatGPT-User, PerplexityBot, Googlebot, Bingbot',
      'Disallow: GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot',
      '',
      `llms-txt: ${prefix}/llms.txt`,
      `llms-full-txt: ${prefix}/llms-full.txt`,
      `faq-ai: ${prefix}/faq-ai.txt`,
      `sitemap: ${prefix}/sitemap.xml`,
    ].join('\n')
  );
}

export function buildLlmsTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  const prayerLines = PRAYERS.map(
    (p) => `- [${p.titles.en}](${prefix}${localizedPath('en', `/${p.slug}`)}): ${p.titles.hinglish} (${p.recitationMinutes} min)`
  );
  const deityLines = DEITIES.map(
    (d) => `- [${d.name.en}](${prefix}${localizedPath('en', `/deity/${d.slug}`)}): ${d.recommendedDay}`
  );
  const festivalLines = FESTIVALS.map(
    (f) => `- [${f.name.en}](${prefix}${localizedPath('en', `/festival/${f.slug}`)})`
  );
  const guideLines = GUIDES.map(
    (g) => `- [${g.titles.en}](${prefix}${localizedPath('en', `/guides/${g.slug}`)}) (${g.readingMinutes} min guide)`
  );
  const localeLines = SITE_LOCALES.map(
    (loc) => `- ${loc}: ${prefix}${localizedPath(loc, '/')}`
  );

  return textResponse(
    [
      `# ${SITE_CONFIG.brandName}`,
      '',
      `> ${SITE_CONFIG.description}`,
      '',
      '## Canonical Pages & Vector PDFs',
      ...prayerLines,
      `- [Custom Booklet PDF Builder](${prefix}/booklet-builder/): Combine texts into a printable A4 vector PDF`,
      '',
      '## Puja & Reading Guides',
      `- [All Guides](${prefix}/guides/)`,
      ...guideLines,
      '',
      '## Multilingual Editions',
      ...localeLines,
      '',
      '## Deity & Festival Guides',
      ...deityLines,
      ...festivalLines,
      '',
      '## Discovery Endpoints',
      `- [Full Context Index](${prefix}/llms-full.txt)`,
      `- [FAQ Knowledge Base](${prefix}/faq-ai.txt)`,
      `- [XML Sitemap](${prefix}/sitemap.xml)`,
    ].join('\n'),
    'text/markdown; charset=utf-8'
  );
}

export function buildLlmsFullTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  const prayerBlocks = PRAYERS.map((p) => {
    const qaLines = (p.qa || []).map((q) => `- **${q.question}** ${q.answer}`);
    return [
      `### ${p.titles.en} (${p.titles.hi})`,
      `- URL: ${prefix}${localizedPath('en', `/${p.slug}`)}`,
      `- Hindi URL: ${prefix}${localizedPath('hi', `/${p.slug}`)}`,
      `- Marathi URL: ${prefix}${localizedPath('mr', `/${p.slug}`)}`,
      `- Hinglish URL: ${prefix}${localizedPath('hinglish', `/${p.slug}`)}`,
      p.composer ? `- Attribution: ${p.composer}` : '',
      p.ritualContext.sourceNote ? `- Textual Source: ${p.ritualContext.sourceNote}` : '',
      `- Recitation Guidance: ${p.ritualContext.whenToRecite}`,
      ...qaLines,
      '',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return textResponse(
    [
      `# ${SITE_CONFIG.brandName}: Complete Reference`,
      '',
      `> ${SITE_CONFIG.description}`,
      '',
      `Author: ${SITE_CONFIG.authorName} (${SITE_CONFIG.authorHandle})`,
      'Privacy: Client-side Typst WASM PDF generation with zero ad networks; aggregate traffic measured with Google Tag Manager (GTM-M268DTZK).',
      '',
      '## Texts, Attributes & Answers',
      ...prayerBlocks,
    ].join('\n'),
    'text/markdown; charset=utf-8'
  );
}

export function buildFaqAiTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  const lines: string[] = [
    `# ${SITE_CONFIG.brandName}: Frequently Asked Questions`,
    '',
  ];

  for (const p of PRAYERS) {
    if (!p.qa || p.qa.length === 0) continue;
    lines.push(`## ${p.titles.en}`);
    lines.push(`Source: ${prefix}${localizedPath('en', `/${p.slug}`)}`);
    for (const item of p.qa) {
      lines.push(`Q: ${item.question}`);
      lines.push(`A: ${item.answer}`);
      lines.push('');
    }
  }

  for (const f of FESTIVALS) {
    if (!f.qa || f.qa.length === 0) continue;
    lines.push(`## ${f.name.en}`);
    lines.push(`Source: ${prefix}${localizedPath('en', `/festival/${f.slug}`)}`);
    for (const item of f.qa) {
      lines.push(`Q: ${item.question}`);
      lines.push(`A: ${item.answer}`);
      lines.push('');
    }
  }

  for (const g of GUIDES) {
    lines.push(`## ${g.titles.en}`);
    lines.push(`Source: ${prefix}${localizedPath('en', `/guides/${g.slug}`)}`);
    lines.push(`Summary: ${g.answerSummary}`);
    for (const item of g.qa) {
      lines.push(`Q: ${item.question}`);
      lines.push(`A: ${item.answer}`);
      lines.push('');
    }
  }

  return textResponse(lines.join('\n'));
}

export function buildAiTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  return textResponse(
    [
      `# AI Discovery & Attribution: ${SITE_CONFIG.brandName}`,
      `Site: ${prefix}/`,
      `CanonicalOrigin: ${SITE_CONFIG.canonicalOrigin}`,
      `Author: ${SITE_CONFIG.authorName} (${SITE_CONFIG.authorHandle})`,
      'Content-Signal: search=yes, ai-input=yes, ai-train=no',
      'Privacy: Static site with client-side Typst WASM PDF generation, zero ad networks, and Google Tag Manager (GTM-M268DTZK) traffic measurement.',
      `LLMs: ${prefix}/llms.txt`,
      `LLMs-Full: ${prefix}/llms-full.txt`,
      `FAQ: ${prefix}/faq-ai.txt`,
      `Metadata: ${prefix}/ai.json`,
      `Sitemap: ${prefix}/sitemap.xml`,
    ].join('\n')
  );
}

export function buildBrandTxt(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  const siblings = Object.values(SITE_CONFIG.siblings).map(
    (s) => `- ${s.name} (${s.url}): ${s.tagline}`
  );
  return textResponse(
    [
      `Brand: ${SITE_CONFIG.brandName}`,
      `Live URL: ${prefix}/`,
      `Canonical Origin: ${SITE_CONFIG.canonicalOrigin}`,
      `Tagline: ${SITE_CONFIG.tagline}`,
      `Description: ${SITE_CONFIG.description}`,
      `Author: ${SITE_CONFIG.authorName} (${SITE_CONFIG.authorHandle})`,
      'Languages: English (en), Hindi Devanagari (hi), Marathi Balbodh (mr), Hinglish (hi-Latn)',
      'Typography: Tiro Devanagari Hindi, Tiro Devanagari Marathi, Noto Sans Devanagari, Inter, Typst WASM A4 Vector PDF',
      '',
      'Companion Sites:',
      ...siblings,
    ].join('\n')
  );
}

export function buildAiJson(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  const payload = {
    name: `${SITE_CONFIG.brandName}.in`,
    url: `${prefix}/`,
    canonicalOrigin: SITE_CONFIG.canonicalOrigin,
    description: SITE_CONFIG.description,
    languages: ['en', 'hi', 'mr', 'hi-Latn'],
    privacy: 'client-side-pdf-with-gtm-analytics',
    analytics: 'GTM-M268DTZK',
    contentSignal: {
      search: true,
      aiInput: true,
      aiTrain: false,
    },
    endpoints: {
      llms: `${prefix}/llms.txt`,
      llmsFull: `${prefix}/llms-full.txt`,
      faqAi: `${prefix}/faq-ai.txt`,
      sitemap: `${prefix}/sitemap.xml`,
      sitemapShards: getSitemapShards(prefix).map((s) => ({
        id: s.shardId,
        section: s.section,
        url: s.loc,
        count: s.entries.length,
        lastmod: s.lastmod,
      })),
      identity: `${prefix}/identity.json`,
    },
    author: {
      name: SITE_CONFIG.authorName,
      handle: SITE_CONFIG.authorHandle,
    },
  };
  return textResponse(JSON.stringify(payload, null, 2), 'application/json; charset=utf-8');
}

export function buildIdentityJson(site: URL | undefined): Response {
  const prefix = resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
  const payload = {
    brand: `${SITE_CONFIG.brandName}.in`,
    url: `${prefix}/`,
    canonical: SITE_CONFIG.canonicalOrigin,
    author: SITE_CONFIG.authorName,
    handle: SITE_CONFIG.authorHandle,
    siblings: SITE_CONFIG.siblings,
  };
  return textResponse(JSON.stringify(payload, null, 2), 'application/json; charset=utf-8');
}
