// native-mate: progress@0.4.1 | hash:50559c8d671e2dc9
export type ProgressVariant = 'linear' | 'circular'
export type ProgressSize = 'sm' | 'md' | 'lg'

export interface ProgressProps {
  value?: number
  variant?: ProgressVariant
  size?: ProgressSize
  color?: string
  trackColor?: string
  showValue?: boolean
  label?: string
  indeterminate?: boolean
  animated?: boolean
  accessibilityLabel?: string
}
