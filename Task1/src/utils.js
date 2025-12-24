export function extractEmails(text) {
  return [...new Set(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])];
}

export function extractPhones(text) {
  return [...new Set(
    (text.match(/\+?\d[\d\s\-]{7,}\d/g) || [])
      .filter(n => n.length >= 10 && n.length <= 15)
  )];
}


export function extractSocialLinks(pages) {
  const socials = {};
  pages.forEach(p => {
    p.$("a[href]").each((_, el) => {
      const href = p.$(el).attr("href");
      if (!href) return;
      if (href.includes("linkedin")) socials.linkedin = href;
      if (href.includes("twitter") || href.includes("x.com")) socials.twitter = href;
      if (href.includes("youtube")) socials.youtube = href;
      if (href.includes("instagram")) socials.instagram = href;
    });
  });
  return socials;
}
