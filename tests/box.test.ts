import { describe, expect, test } from 'vitest'
import { marginStyle, resolveSides, splitPadding, toPx } from '../src/lib/box.js'

describe('resolveSides', () => {
    test.each([
        ['1px', ['1px', '1px', '1px', '1px']],
        ['1px 2px', ['1px', '2px', '1px', '2px']],
        ['1px 2px 3px', ['1px', '2px', '3px', '2px']],
        ['1px 2px 3px 4px', ['1px', '2px', '3px', '4px']],
        ['calc(1px + (2px * 3)) 0', ['calc(1px + (2px * 3))', '0', 'calc(1px + (2px * 3))', '0']],
    ])('expands %s', (padding, [top, right, bottom, left]) => {
        expect(resolveSides({ padding }, 'padding')).toEqual({ top, right, bottom, left })
    })

    test('lets the later declaration win', () => {
        expect(resolveSides({ margin: '1px', marginTop: '9px' }, 'margin').top).toBe('9px')
        expect(resolveSides({ marginTop: '9px', margin: '1px' }, 'margin').top).toBe('1px')
    })

    test.each(['', '1px 2px 3px 4px 5px', '1px !important'])('leaves %j alone', (margin) => {
        expect(resolveSides({ margin }, 'margin', { top: '16px' })).toEqual({})
    })
})

test.each([
    [12, 12],
    ['12px', 12],
    [' 1.5em ', 24],
    ['.5rem', 8],
    ['3pt', 4],
    ['10%', 60],
    ['0', 0],
    ['12', undefined],
    ['5vw', undefined],
    ['calc(1px + 1em)', undefined],
    [undefined, undefined],
])('toPx(%j) is %j', (length, px) => {
    expect(toPx(length)).toBe(px)
})

test('splitPadding separates every padding property', () => {
    expect(splitPadding({ color: 'red', padding: '1px', paddingInlineStart: '2px' })).toEqual({
        table: { color: 'red' },
        cell: { padding: '1px', paddingInlineStart: '2px' },
    })
})

describe('marginStyle', () => {
    test('applies every shortcut, and the most specific one wins', () => {
        expect(marginStyle({ m: 1, my: '2', mt: 0 })).toEqual({
            margin: '1px',
            marginTop: '0px',
            marginBottom: '2px',
        })
    })

    test('keeps units', () => {
        expect(marginStyle({ m: '0 auto', mb: '1em' })).toEqual({
            margin: '0px auto',
            marginBottom: '1em',
        })
    })
})
