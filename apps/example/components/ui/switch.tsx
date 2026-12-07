// native-mate: switch@0.4.1 | hash:5d3ba154e66aac84
import React, { useCallback } from 'react'
import { Pressable, View, ActivityIndicator } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolateColor,
} from 'react-native-reanimated'
import { useTheme, Text, makeStyles, readableOn, useHaptics, useDirection } from '@native-mate/core'
import type { SwitchProps } from './switch.types'

const sizeMap = {
  sm: { trackW: 38, trackH: 22, thumb: 16, padding: 3 },
  md: { trackW: 50, trackH: 28, thumb: 22, padding: 3 },
  lg: { trackW: 62, trackH: 34, thumb: 28, padding: 3 },
}

const useStyles = makeStyles((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  rowReverse: { flexDirection: 'row-reverse', alignItems: 'center', gap: theme.spacing.sm },
  labelCol: { flex: 1, gap: 2 },
  description: { color: theme.colors.muted },
}))

export const Switch: React.FC<SwitchProps> = ({
  value,
  onValueChange,
  label,
  description,
  disabled = false,
  size = 'md',
  color,
  loading = false,
  haptic = true,
  labelPosition = 'right',
  accessibilityLabel,
}) => {
  const theme = useTheme()
  const styles = useStyles()
  const haptics = useHaptics()
  // `sign` is 1 in LTR, -1 in RTL. Plain number, so the worklet below can
  // safely close over it.
  const { sign } = useDirection()
  const cfg = sizeMap[size]
  const activeColor = color ?? theme.colors.success
  // The thumb rides the filled track, whose color is either a caller-supplied
  // accent or the success token — neither has a paired `on*` token, so the
  // legible foreground is computed from the fill itself.
  const thumbColor = readableOn(activeColor)

  const progress = useSharedValue(value ? 1 : 0)

  React.useEffect(() => {
    progress.value = withSpring(value ? 1 : 0, { mass: 0.4, damping: 14, stiffness: 200 })
  }, [value])

  // `translateX` is a physical axis that RN never mirrors, so the thumb's travel
  // is signed by hand — off sits at the start edge and on at the end edge in
  // both directions.
  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: sign * progress.value * (cfg.trackW - cfg.thumb - cfg.padding * 2) }],
  }))

  // Hoisted out of the worklet: a `theme.…` read inside one copies the entire
  // theme object to the UI thread on every evaluation. Only this plain string
  // array crosses the boundary now.
  const trackRange = [theme.colors.border, activeColor]

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], trackRange),
  }))

  const handlePress = useCallback(() => {
    if (disabled || loading) return
    haptics.trigger(haptic)
    onValueChange(!value)
  }, [disabled, loading, value, onValueChange, haptic, haptics])

  const switchEl = (
    <Animated.View
      style={[
        {
          width: cfg.trackW,
          height: cfg.trackH,
          borderRadius: cfg.trackH / 2,
          padding: cfg.padding,
          justifyContent: 'center',
          opacity: disabled ? 0.45 : 1,
        },
        trackStyle,
      ]}
    >
      {loading ? (
        <View style={{
          width: cfg.thumb,
          height: cfg.thumb,
          borderRadius: cfg.thumb / 2,
          backgroundColor: thumbColor,
          alignItems: 'center',
          justifyContent: 'center',
          marginStart: value ? cfg.trackW - cfg.thumb - cfg.padding * 2 : 0,
        }}>
          <ActivityIndicator size={cfg.thumb * 0.55} color={activeColor} />
        </View>
      ) : (
        <Animated.View
          style={[
            {
              width: cfg.thumb,
              height: cfg.thumb,
              borderRadius: cfg.thumb / 2,
              // Thumb sits on the filled track — contrast-picked against it.
              backgroundColor: thumbColor,
              borderWidth: 0.5,
              borderColor: 'rgba(0,0,0,0.08)',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3,
              elevation: 3,
            },
            thumbStyle,
          ]}
        />
      )}
    </Animated.View>
  )

  const labelEl = (label || description) ? (
    <View style={[styles.labelCol, { opacity: disabled ? 0.45 : 1 }]}>
      {label && <Text variant="body">{label}</Text>}
      {description && <Text variant="caption" style={styles.description}>{description}</Text>}
    </View>
  ) : null

  return (
    <Pressable
      onPress={handlePress}
      style={labelPosition === 'left' ? styles.rowReverse : styles.row}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ checked: value, disabled: disabled || loading }}
    >
      {labelEl}
      {switchEl}
    </Pressable>
  )
}
