import type { StandardProperties } from 'csstype'

/** Writes a style object as a `style` attribute. Properties without a value are left out. */
export const styleToString = (
    style: StandardProperties | Record<string, string | number | null | undefined>,
) => Object.entries<string | number | null | undefined>({ ...style })
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([property, value]) =>
        `${property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}:${value};`
    )
    .join('')
