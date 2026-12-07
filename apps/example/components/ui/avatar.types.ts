// native-mate: avatar@0.3.0 | hash:e3f9221e7ad736d1
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away'

export interface AvatarProps {
  src?: string
  name?: string
  fallback?: string
  size?: AvatarSize
  status?: AvatarStatus
  shape?: 'circle' | 'square'
  color?: string
  accessibilityLabel?: string
  testID?: string
}

export interface AvatarGroupProps {
  avatars: Omit<AvatarProps, 'size'>[]
  size?: AvatarSize
  max?: number
  spacing?: number
  testID?: string
}
