import siteEn from '../content/settings/en/site.json';
import siteId from '../content/settings/id/site.json';
import siteKo from '../content/settings/ko/site.json';

import homeEn from '../content/settings/en/home.json';
import homeId from '../content/settings/id/home.json';
import homeKo from '../content/settings/ko/home.json';

import aboutEn from '../content/settings/en/about.json';
import aboutId from '../content/settings/id/about.json';
import aboutKo from '../content/settings/ko/about.json';

import ppoEn from '../content/settings/en/ppo.json';
import ppoId from '../content/settings/id/ppo.json';
import ppoKo from '../content/settings/ko/ppo.json';

import pcAbsEn from '../content/settings/en/pc-abs.json';
import pcAbsId from '../content/settings/id/pc-abs.json';
import pcAbsKo from '../content/settings/ko/pc-abs.json';

import blogEn from '../content/settings/en/blog.json';
import blogId from '../content/settings/id/blog.json';
import blogKo from '../content/settings/ko/blog.json';

import contactEn from '../content/settings/en/contact.json';
import contactId from '../content/settings/id/contact.json';
import contactKo from '../content/settings/ko/contact.json';

import privacyEn from '../content/settings/en/privacy.json';
import privacyId from '../content/settings/id/privacy.json';
import privacyKo from '../content/settings/ko/privacy.json';

import termsEn from '../content/settings/en/terms.json';
import termsId from '../content/settings/id/terms.json';
import termsKo from '../content/settings/ko/terms.json';

export type Lang = 'en' | 'id' | 'ko';

export const supportedLangs: Lang[] = ['en', 'id', 'ko'];
export const defaultLang: Lang = 'en';

export const normalizeLang = (lang?: string): Lang => {
  if (lang === 'id' || lang === 'ko') return lang;
  return 'en';
};

export const getSiteSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return siteId;
  if (l === 'ko') return siteKo;
  return siteEn;
};

export const getHomeSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return homeId;
  if (l === 'ko') return homeKo;
  return homeEn;
};

export const getAboutSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return aboutId;
  if (l === 'ko') return aboutKo;
  return aboutEn;
};

export const getCertificates = (lang?: string) => {
  const about = getAboutSettings(lang);
  return (about as any)?.certifications?.items || [];
};

export const getPpoSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return ppoId;
  if (l === 'ko') return ppoKo;
  return ppoEn;
};

export const getPcAbsSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return pcAbsId;
  if (l === 'ko') return pcAbsKo;
  return pcAbsEn;
};

export const getBlogSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return blogId;
  if (l === 'ko') return blogKo;
  return blogEn;
};

export const getContactSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return contactId;
  if (l === 'ko') return contactKo;
  return contactEn;
};

export const getPrivacySettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return privacyId;
  if (l === 'ko') return privacyKo;
  return privacyEn;
};

export const getTermsSettings = (lang?: string) => {
  const l = normalizeLang(lang);
  if (l === 'id') return termsId;
  if (l === 'ko') return termsKo;
  return termsEn;
};

export const getLocalizedPath = (currentPath: string, targetLang: string): string => {
  // Strip leading lang if any (/id/ or /ko/)
  let path = currentPath.replace(/^\/(id|ko)(\/|$)/, '/');
  if (!path.startsWith('/')) path = '/' + path;

  const tLang = normalizeLang(targetLang);
  if (tLang === 'en') {
    return path;
  }
  return `/${tLang}${path === '/' ? '/' : path}`;
};
