import { FUNPUT_CONSTANTS as links } from './constants';
import type { PlatformId } from './platforms';

export type Locale = 'vi' | 'en';
export type LanguageAlternates = Record<Locale, string>;

export const sponsorPaths: LanguageAlternates = { vi: '/sponsor/', en: '/en/sponsor/' };
export const privacyPaths: LanguageAlternates = { vi: '/privacy/', en: '/en/privacy/' };

export function localizedLandingPath(locale: Locale, platform?: PlatformId): string {
  const home = locale === 'en' ? '/en/' : '/';
  return platform ? `${home}${platform}/` : home;
}

export function localizedLandingAlternates(platform?: PlatformId): LanguageAlternates {
  return {
    vi: localizedLandingPath('vi', platform),
    en: localizedLandingPath('en', platform),
  };
}

export function localizedDocsHome(locale: Locale): string {
  return locale === 'en' ? `${links.DOCS_URL}en/` : links.DOCS_URL;
}

export function localizedInstallDocs(locale: Locale, platform?: PlatformId): string {
  if (locale === 'vi')
    return platform ? `${links.INSTALL_DOCS_URL}${platform}/` : links.INSTALL_DOCS_URL;

  const install = `${localizedDocsHome(locale)}docs/install`;
  return platform ? `${install}/${platform}${platform === 'linux' ? '/' : ''}` : `${install}/`;
}
