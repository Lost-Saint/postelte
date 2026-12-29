import type { StandardProperties } from 'csstype'

/** Replaces an element's string `style` attribute with a style object. */
export type WithStyle<Attributes> = Omit<Attributes, 'style'> & { style?: StandardProperties }
