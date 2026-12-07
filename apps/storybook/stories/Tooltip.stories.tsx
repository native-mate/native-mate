import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { Tooltip } from '../../../packages/registry/components/tooltip/tooltip'
import { Button } from '../../../packages/registry/components/button/button'

const meta: Meta = {
  title: 'Overlay/Tooltip',
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <View style={{ padding: 48, alignItems: 'center' }}>
      <Tooltip content="This is a tooltip">
        <Button>Press me</Button>
      </Tooltip>
    </View>
  ),
}

export const Bottom: Story = {
  render: () => (
    <View style={{ padding: 48, alignItems: 'center' }}>
      <Tooltip content="Tooltip below" position="bottom">
        <Button>Bottom tooltip</Button>
      </Tooltip>
    </View>
  ),
}

export const Left: Story = {
  render: () => (
    <View style={{ padding: 48, alignItems: 'center' }}>
      <Tooltip content="Tooltip on the left" position="left">
        <Button>Left tooltip</Button>
      </Tooltip>
    </View>
  ),
}

export const Right: Story = {
  render: () => (
    <View style={{ padding: 48, alignItems: 'center' }}>
      <Tooltip content="Tooltip on the right" position="right">
        <Button>Right tooltip</Button>
      </Tooltip>
    </View>
  ),
}

export const AllPlacements: Story = {
  render: () => (
    <View style={{ gap: 24, padding: 48, alignItems: 'center' }}>
      <Tooltip content="Top tooltip" position="top">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" position="bottom">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip content="Left tooltip" position="left">
        <Button>Left</Button>
      </Tooltip>
      <Tooltip content="Right tooltip" position="right">
        <Button>Right</Button>
      </Tooltip>
    </View>
  ),
}
