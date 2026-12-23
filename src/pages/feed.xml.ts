import { releaseFeed } from '../lib/release-feed';

export const GET = ({ site }: { site: URL }) => releaseFeed(site, 'zh-CN');
