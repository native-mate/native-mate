import type { ViewProps } from 'react-native'

export interface ScreenProps extends ViewProps {
  children: React.ReactNode
  backgroundColor?: string
}
