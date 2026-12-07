import { StyleSheet } from 'react-native'
import type { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { useTheme } from './useTheme'
import type { ResolvedTheme } from '../tokens/types'

// RN 0.88 removed StyleSheet.NamedStyles; without a constraint, literals like
// 'flex-end' widen to string and fail its stricter style types. Same shape as
// the old RN type, so behaviour on 0.73-0.81 is unchanged.
type NamedStyles<T> = { [P in keyof T]: ViewStyle | TextStyle | ImageStyle }

type StyleFactory<T extends NamedStyles<T>> = (theme: ResolvedTheme) => T

// Exported for tests; not part of the public package surface.
export function stylesForTheme<T extends NamedStyles<T>>(
  cache: WeakMap<ResolvedTheme, T>,
  factory: StyleFactory<T>,
  theme: ResolvedTheme,
): T {
  let styles = cache.get(theme)
  if (!styles) {
    // `as any`: RN 0.88's create() returns its own internal style type, not T.
    styles = StyleSheet.create(factory(theme) as any) as T
    cache.set(theme, styles)
  }
  return styles
}

export function makeStyles<T extends NamedStyles<T>>(
  factory: StyleFactory<T>,
): () => T {
  // Cached per resolved theme, not per component instance: 200 mounted rows share
  // one StyleSheet.create per theme. The WeakMap self-cleans when a theme object
  // is replaced.
  const cache = new WeakMap<ResolvedTheme, T>()
  return function useStyles(): T {
    return stylesForTheme(cache, factory, useTheme())
  }
}
