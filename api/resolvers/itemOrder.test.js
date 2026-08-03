/* eslint-env jest */

import { itemOrderByClause } from './itemOrder'

describe('itemOrderByClause', () => {
  it('sorts a user\'s own items by their own sats', () => {
    expect(itemOrderByClause({ by: 'sats', sort: 'user' }))
      .toBe('ORDER BY "Item".msats DESC, "Item".id DESC')
  })

  it('keeps ranktop ordering for feed sats sorting', () => {
    expect(itemOrderByClause({ by: 'sats', sort: 'top' }))
      .toBe('ORDER BY "Item".ranktop DESC, "Item".id DESC')
  })

  it.each([
    ['comments', 'ORDER BY "Item".ncomments DESC'],
    ['downsats', 'ORDER BY "Item"."downMsats" DESC'],
    ['new', 'ORDER BY "Item".created_at DESC']
  ])('preserves %s ordering', (by, expected) => {
    expect(itemOrderByClause({ by, sort: 'user' })).toBe(expected)
  })

  it('uses bookmarkCreatedAt for bookmarks', () => {
    expect(itemOrderByClause({ by: 'new', type: 'bookmarks', sort: 'user' }))
      .toBe('ORDER BY "bookmarkCreatedAt" DESC')
  })
})
