export const REGIONS = ['Europe', 'North America', 'Asia Pacific', 'Other']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateProfile(profile) {
  const name = String(profile.name ?? '').trim()
  const email = String(profile.email ?? '').trim().toLowerCase()
  const region = String(profile.region ?? '')
  const errors = {}

  if (name.length < 2) {
    errors.name = 'Enter at least 2 characters for your name.'
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, such as name@example.com.'
  }

  if (!REGIONS.includes(region)) {
    errors.region = 'Choose one of the available regions.'
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: null }
  }

  return {
    errors: {},
    values: {
      name,
      email,
      region,
    },
  }
}
