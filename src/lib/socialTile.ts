import type { SocialIcon } from '../types'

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
    default:
      return 'from-[#cec4e3]/90 to-[#93aec4]/90 shadow-[0_16px_36px_-14px_rgba(147,174,196,0.8)]'
  }
}
