export type ProfileInput = {
  name: string
  email: string
  region: string
}

export type ProfileErrors = Partial<Record<keyof ProfileInput, string>>

export type ValidatedProfile = {
  name: string
  email: string
  region: string
}

export function validateProfile(profile: ProfileInput): {
  errors: ProfileErrors
  values: ValidatedProfile | null
}

export const REGIONS: readonly string[]
