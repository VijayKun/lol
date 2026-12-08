import type { SocialIcon } from '../types'

const HOST_ICONS: [string[], SocialIcon][] = [
  [['instagram.com'], 'instagram'],
  [['x.com', 'twitter.com'], 'x'],
  [['threads.net'], 'threads'],
  [['facebook.com', 'fb.com'], 'facebook'],
  [['messenger.com', 'm.me'], 'messenger'],
  [['whatsapp.com', 'wa.me'], 'whatsapp'],
  [['linkedin.com'], 'linkedin'],
  [['spotify.com'], 'spotify'],
  [['vimeo.com'], 'vimeo'],
  [['snapchat.com'], 'snapchat'],
  [['tumblr.com'], 'tumblr'],
  [['line.me'], 'line'],
  [['wechat.com', 'weixin.qq.com'], 'wechat'],
  [['twitch.tv'], 'twitch'],
  [['skype.com'], 'skype'],
  [['reddit.com'], 'reddit'],
  [['dribbble.com'], 'dribbble'],
  [['t.me', 'telegram.me', 'telegram.org'], 'telegram'],
  [['soundcloud.com'], 'soundcloud'],
  [['behance.net'], 'behance'],
  [['github.com'], 'github'],
  [['youtube.com', 'youtu.be'], 'youtube'],
  [['tiktok.com'], 'tiktok'],
  [['pinterest.com', 'pin.it'], 'pinterest'],
]

export function iconFromUrl(url: string): SocialIcon {
  const raw = url.trim()
  if (!raw) return 'link'
  try {
    const host = new URL(raw.includes('://') ? raw : `https://${raw}`)
      .hostname.replace(/^www\./, '')
      .toLowerCase()
    for (const [hosts, icon] of HOST_ICONS) {
      if (hosts.some((match) => host === match || host.endsWith(`.${match}`))) return icon
    }
  } catch {
    return 'link'
  }
  return 'link'
}

export function socialTile(icon: SocialIcon): string {
  switch (icon) {
    case 'instagram':
      return 'from-[#f7b23b]/90 via-[#e0477e]/90 to-[#8a3ab9]/90 shadow-[0_16px_36px_-14px_rgba(224,71,126,0.85)]'
    case 'x':
      return 'from-[#4a4a52]/95 to-[#0a0a0c]/95 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.9)]'
    case 'threads':
      return 'from-[#4b68ff]/90 to-[#5b3df0]/95 shadow-[0_16px_36px_-14px_rgba(91,61,240,0.85)]'
    case 'pinterest':
      return 'from-[#cb4c3f]/95 to-[#e60023]/95 shadow-[0_16px_36px_-14px_rgba(230,0,35,0.8)]'
    case 'github':
      return 'from-[#6b717a]/95 to-[#1b1f24]/95 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.9)]'
    case 'youtube':
      return 'from-[#ff7278]/95 to-[#d40000]/95 shadow-[0_16px_36px_-14px_rgba(212,0,0,0.8)]'
    case 'tiktok':
      return 'from-[#25f4ee]/90 via-[#8a3ab9]/85 to-[#fe2c55]/95 shadow-[0_16px_36px_-14px_rgba(254,44,85,0.8)]'
    case 'facebook':
      return 'from-[#5b8cff]/95 to-[#1877f2]/95 shadow-[0_16px_36px_-14px_rgba(24,119,242,0.8)]'
    case 'messenger':
      return 'from-[#00b2ff]/95 via-[#5b5bff]/95 to-[#a64bff]/95 shadow-[0_16px_36px_-14px_rgba(91,91,255,0.8)]'
    case 'whatsapp':
      return 'from-[#4ee46b]/95 to-[#128c7e]/95 shadow-[0_16px_36px_-14px_rgba(18,140,126,0.8)]'
    case 'linkedin':
      return 'from-[#4aa4ff]/95 to-[#0a66c2]/95 shadow-[0_16px_36px_-14px_rgba(10,102,194,0.8)]'
    case 'spotify':
      return 'from-[#4ee47a]/95 to-[#1db954]/95 shadow-[0_16px_36px_-14px_rgba(29,185,84,0.8)]'
    case 'vimeo':
      return 'from-[#5ce1ff]/95 to-[#00adef]/95 shadow-[0_16px_36px_-14px_rgba(0,173,239,0.8)]'
    case 'snapchat':
      return 'from-[#ffe970]/95 to-[#ffd400]/95 shadow-[0_16px_36px_-14px_rgba(255,212,0,0.7)]'
    case 'tumblr':
      return 'from-[#4a6fa5]/95 to-[#35475c]/95 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.8)]'
    case 'line':
      return 'from-[#5ce870]/95 to-[#06c755]/95 shadow-[0_16px_36px_-14px_rgba(6,199,85,0.8)]'
    case 'wechat':
      return 'from-[#6ee870]/95 to-[#09bb07]/95 shadow-[0_16px_36px_-14px_rgba(9,187,7,0.8)]'
    case 'twitch':
      return 'from-[#c79cff]/95 to-[#9146ff]/95 shadow-[0_16px_36px_-14px_rgba(145,70,255,0.8)]'
    case 'skype':
      return 'from-[#6fd6ff]/95 to-[#00aff0]/95 shadow-[0_16px_36px_-14px_rgba(0,175,240,0.8)]'
    case 'reddit':
      return 'from-[#ff9c5b]/95 to-[#ff4500]/95 shadow-[0_16px_36px_-14px_rgba(255,69,0,0.8)]'
    case 'dribbble':
      return 'from-[#ff9bd6]/95 to-[#ea4c89]/95 shadow-[0_16px_36px_-14px_rgba(234,76,137,0.8)]'
    case 'telegram':
      return 'from-[#65d6ff]/95 to-[#229ed9]/95 shadow-[0_16px_36px_-14px_rgba(34,158,217,0.8)]'
    case 'soundcloud':
      return 'from-[#ffb35c]/95 to-[#ff5500]/95 shadow-[0_16px_36px_-14px_rgba(255,85,0,0.8)]'
    case 'behance':
      return 'from-[#6ca8ff]/95 to-[#1769ff]/95 shadow-[0_16px_36px_-14px_rgba(23,105,255,0.8)]'
    case 'discord':
      return 'from-[#7b8cff]/95 to-[#5865f2]/95 shadow-[0_16px_36px_-14px_rgba(88,101,242,0.8)]'
    case 'paypal':
      return 'from-[#7fd0ff]/95 to-[#003087]/95 shadow-[0_16px_36px_-14px_rgba(0,48,135,0.8)]'
    case 'roblox':
      return 'from-[#5f6062]/95 to-[#111214]/95 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.9)]'
    case 'steam':
      return 'from-[#8f9aa6]/95 to-[#1b2838]/95 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.9)]'
    case 'patreon':
      return 'from-[#ffb26b]/95 to-[#ff424d]/95 shadow-[0_16px_36px_-14px_rgba(255,66,77,0.8)]'
    case 'email':
      return 'from-[#8f8f8f]/95 to-[#3f3f46]/95 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.8)]'
    case 'figma':
      return 'from-[#ff8a80]/95 via-[#a259ff]/95 to-[#1abcfe]/95 shadow-[0_16px_36px_-14px_rgba(162,89,255,0.8)]'
    default:
      return 'from-[#cec4e3]/90 to-[#93aec4]/90 shadow-[0_16px_36px_-14px_rgba(147,174,196,0.8)]'
  }
}
