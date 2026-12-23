export const site = {
  title: 'OpenDesk',
  description: 'Personal AI operator for desktop workflows.',
  repoUrl: 'https://gitcode.com/openharmony-robot/opendesk',
  nav: [
    { label: '首页', href: '/' },
    { label: '使用文档', href: '/docs/', activePath: '/docs/' },
    { label: '开发文档', href: '/docs/dev/', activePath: '/docs/dev/' },
    { label: '场景概览', href: '/gallery/' },
    { label: '下载', href: '/download/', activePath: '/download/' },
  ],
  socialLinks: {
    email: 'mailto:web@openharmony.io',
    repo: 'https://gitcode.com/openharmony-robot/opendesk',
    bilibili: 'https://space.bilibili.com/2029471800',
  },
  foundationDesc: 'OpenDesk 是由开放原子开源基金会（OpenAtom Foundation）孵化及运营的开源项目',
  protocolLinks: [
    { label: '商标使用指南', englishLabel: 'Trademark guidelines', href: 'https://www.openharmony.cn/Dictionary' },
    { label: '隐私政策', englishLabel: 'Privacy policy', href: 'https://www.openharmony.cn/Privacy' },
    { label: '使用条款', englishLabel: 'Terms of use', href: 'https://www.openharmony.cn/UseClause' },
    { label: '项目群管理制度', englishLabel: 'Project governance', href: 'https://www.openharmony.cn/management' },
  ],
  foundationCopyright: 'Copyright © 2026 OPENATOM FOUNDATION. All rights reserved.',
};

export function footerCopy(en: boolean) {
  return {
    description: en ? 'OpenDesk is an open source project incubated and operated by the OpenAtom Foundation.' : site.foundationDesc,
    links: site.protocolLinks.map(({ href, label, englishLabel }) => ({ href, label: en ? englishLabel : label })),
  };
}
