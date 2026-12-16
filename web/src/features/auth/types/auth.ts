export type LoginField = 'username' | 'password'

export type LoginErrors = Partial<Record<LoginField, string>>
