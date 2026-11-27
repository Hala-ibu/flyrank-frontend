import assert from 'node:assert/strict'
import test from 'node:test'
import { REGIONS, validateProfile } from './profile-validation.mjs'

test('trims a name and normalizes email before returning valid values', () => {
  const result = validateProfile({
    name: '  Hala Kablaoui  ',
    email: '  HALA@example.com ',
    region: 'Europe',
  })

  assert.deepEqual(result.errors, {})
  assert.deepEqual(result.values, {
    name: 'Hala Kablaoui',
    email: 'hala@example.com',
    region: 'Europe',
  })
})

test('rejects a name shorter than two characters', () => {
  const result = validateProfile({
    name: ' A ',
    email: 'hala@example.com',
    region: 'Europe',
  })

  assert.equal(result.values, null)
  assert.match(result.errors.name, /at least 2 characters/)
})

test('rejects missing and malformed email addresses', () => {
  for (const email of ['', 'not-an-email', 'missing-domain@']) {
    const result = validateProfile({
      name: 'Hala',
      email,
      region: 'Europe',
    })

    assert.equal(result.values, null)
    assert.match(result.errors.email, /valid email address/)
  }
})

test('rejects values outside the allowed region list', () => {
  const result = validateProfile({
    name: 'Hala',
    email: 'hala@example.com',
    region: 'Mars',
  })

  assert.equal(result.values, null)
  assert.match(result.errors.region, /available regions/)
  assert.ok(REGIONS.includes('Europe'))
})

test('reports all invalid fields together', () => {
  const result = validateProfile({ name: '', email: 'bad', region: '' })

  assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'name', 'region'])
  assert.equal(result.values, null)
})
