// native-mate: skeleton@0.3.1 | hash:2f4d131dfb0d18f3
import type { ViewStyle } from 'react-native'

export type SkeletonVariant = 'pulse' | 'shimmer'

export interface SkeletonProps {
  width?: number | string
  height?: number
  borderRadius?: number
  variant?: SkeletonVariant
  style?: ViewStyle
  /** CSP nonce applied to the injected <style> tag (web only) */
  nonce?: string
}

export interface SkeletonTextProps {
  lines?: number
  lastLineWidth?: string | number
  variant?: SkeletonVariant
  style?: ViewStyle
  /** CSP nonce applied to the injected <style> tag (web only) */
  nonce?: string
}

export interface SkeletonAvatarProps {
  size?: number
  showText?: boolean
  textLines?: number
  variant?: SkeletonVariant
  style?: ViewStyle
}

export interface SkeletonCardProps {
  imageHeight?: number
  lines?: number
  variant?: SkeletonVariant
  style?: ViewStyle
}
