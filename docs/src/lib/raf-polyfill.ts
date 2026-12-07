// react-native-worklets 0.13 calls requestAnimationFrame on web without the
// SSR fallback 0.7 had, so prerendering animated previews throws on the server.
if (typeof globalThis.requestAnimationFrame === 'undefined') {
  globalThis.requestAnimationFrame = (cb: FrameRequestCallback) =>
    setTimeout(() => cb(performance.now()), 16) as unknown as number
}
export {}
