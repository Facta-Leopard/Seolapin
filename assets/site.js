/* Seolapin 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'seolapin',
  name: 'Seolapin',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어']],
  logo: { light: 'assets/img/icon-64.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { en: 'Support', ko: '지원' } },
    { k: 'privacy', href: 'privacy.html', label: { en: 'Privacy', ko: '개인정보 처리방침' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/seolapin/id6764760496', label: { en: 'App Store', ko: 'App Store' } },
  titles: {
    home: { en: 'Seolapin', ko: 'Seolapin' },
    support: { en: 'Seolapin Support', ko: 'Seolapin 지원' },
    privacy: { en: 'Seolapin Privacy Policy', ko: 'Seolapin 개인정보 처리방침' }
  },
  descriptions: {
    home: {
      en: 'Open Korean HWP/HWPX documents and understand, translate, make simple text edits, and export them.',
      ko: '한국의 HWP/HWPX 문서를 열고 이해·번역·간단한 텍스트 편집과 내보내기를 지원합니다.'
    }
  },
  foot: {
    links: [
      { href: 'index.html', label: { en: 'Home', ko: '홈' } },
      { href: 'support.html', label: { en: 'Support', ko: '지원' } },
      { href: 'privacy.html', label: { en: 'Privacy Policy', ko: '개인정보 처리방침' } },
      { href: 'https://github.com/Facta-Leopard/Seolapin/issues', label: { en: 'Contact (GitHub Issues)', ko: '문의(GitHub Issues)' } }
    ],
    notes: [
      { en: 'Seolapin is not affiliated with, endorsed by, certified by, or sponsored by Hancom Inc. Names such as HWP and HWPX are used only to describe document format compatibility.',
        ko: 'Seolapin은 Hancom Inc.와 제휴, 보증, 인증 또는 후원을 받은 제품이 아닙니다. HWP 및 HWPX 등의 명칭은 문서 형식 호환성 설명을 위해서만 사용됩니다.' },
      { en: 'Apple, the Apple logo, iPad, Apple Intelligence and App Store are trademarks of Apple Inc.',
        ko: 'Apple, Apple 로고, iPad, Apple Intelligence, App Store는 Apple Inc.의 상표입니다.' }
    ],
    copy: '© 2026 Facta-Leopard'
  }
};
