import type { StandardProperties } from 'csstype'

// Ported from react-email (MIT, see THIRD_PARTY_LICENSES.md): parse-padding, compute-margins and spaces.

type Length = string | number

/** The sides a style sets. A side that is missing was not set, or could not be read. */
export interface Sides<T> {
    top?: T
    right?: T
    bottom?: T
    left?: T
}

type Box = 'margin' | 'padding'

/** Splits a shorthand on whitespace, except the whitespace inside `calc()` or `var()`. */
const splitShorthand = (value: string): string[] => {
    const parts: string[] = []
    let part = ''
    let depth = 0

    for (const character of value.trim()) {
        if (character === '(') depth += 1
        else if (character === ')') depth -= 1

        if (depth === 0 && /\s/.test(character)) {
            if (part) parts.push(part)
            part = ''
        } else {
            part += character
        }
    }
    if (part) parts.push(part)
    return parts
}

const expandShorthand = (value: Length): Sides<Length> => {
    const parts = typeof value === 'number' ? [value] : splitShorthand(value)
    const [top, right = top, bottom = top, left = right] = parts

    // `!important` belongs to the whole declaration, so it cannot be split into sides.
    if (
        top === undefined || right === undefined || bottom === undefined || left === undefined
        || parts.length > 4 || String(value).includes('!')
    ) {
        return {}
    }
    return { top, right, bottom, left }
}

/** Resolves a box shorthand and its longhands to sides. As in CSS, the later declaration wins. */
export const resolveSides = (
    style: StandardProperties,
    box: Box,
    initial: Sides<Length> = {},
): Sides<Length> => {
    let sides = { ...initial }

    for (const [property, value] of Object.entries<Length | undefined>({ ...style })) {
        if (value === undefined) continue
        if (property === box) sides = expandShorthand(value)
        else if (property === `${box}Top`) sides.top = value
        else if (property === `${box}Right`) sides.right = value
        else if (property === `${box}Bottom`) sides.bottom = value
        else if (property === `${box}Left`) sides.left = value
    }
    return sides
}

const PIXELS_PER_UNIT = {
    px: 1,
    pt: 4 / 3,
    em: 16,
    rem: 16,
    // Emails are about 600px wide.
    '%': 6,
}

const isKnownUnit = (unit: string): unit is keyof typeof PIXELS_PER_UNIT => unit in PIXELS_PER_UNIT

/** Converts a length to pixels, or `undefined` when only the email client can resolve it, as with `calc()`. */
export const toPx = (length: Length | undefined): number | undefined => {
    if (typeof length === 'number') return length
    const [, amount, unit = ''] = /^(\d+(?:\.\d+)?|\.\d+)([a-z]+|%)?$/i.exec(length?.trim() ?? '')
        ?? []
    if (amount === undefined) return undefined
    if (isKnownUnit(unit)) return Number(amount) * PIXELS_PER_UNIT[unit]
    // Zero is the only length CSS allows without a unit.
    return unit === '' && Number(amount) === 0 ? 0 : undefined
}

export const pxToPt = (px: number) => (px * 3) / 4

/** Separates the padding from the other styles, so that a table can put it on its cell. */
export const splitPadding = (style: StandardProperties) => {
    const table: Record<string, Length> = {}
    const cell: Record<string, Length> = {}

    for (const [property, value] of Object.entries<Length | undefined>({ ...style })) {
        if (value !== undefined) (property.startsWith('padding') ? cell : table)[property] = value
    }
    return { table, cell }
}

/** Margin shortcuts. A number, or a string of only digits, is in pixels. */
export interface Margin {
    m?: Length | undefined
    mx?: Length | undefined
    my?: Length | undefined
    mt?: Length | undefined
    mr?: Length | undefined
    mb?: Length | undefined
    ml?: Length | undefined
}

const withUnit = (value: Length) =>
    /^-?(\d+(\.\d*)?|\.\d+)$/.test(String(value)) ? `${value}px` : String(value)

/** Turns margin shortcuts into styles. A shortcut for one side wins over a shortcut for more sides. */
export const marginStyle = ({ m, mx, my, mt, mr, mb, ml }: Margin): StandardProperties => {
    const style: StandardProperties = {}
    const top = mt ?? my
    const right = mr ?? mx
    const bottom = mb ?? my
    const left = ml ?? mx

    if (m !== undefined) style.margin = splitShorthand(String(m)).map(withUnit).join(' ')
    if (top !== undefined) style.marginTop = withUnit(top)
    if (right !== undefined) style.marginRight = withUnit(right)
    if (bottom !== undefined) style.marginBottom = withUnit(bottom)
    if (left !== undefined) style.marginLeft = withUnit(left)
    return style
}
