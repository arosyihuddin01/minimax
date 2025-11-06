import { supabase } from './supabase-client'

export interface ResetPasswordOptions {
  email: string
  redirectTo?: string
}

export interface UpdatePasswordOptions {
  password: string
}

/**
 * Send password reset email to user
 */
export async function sendPasswordResetEmail({ email, redirectTo }: ResetPasswordOptions) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: redirectTo || `${window.location.origin}/auth/reset-password`,
  })

  if (error) {
    throw new Error(error.message)
  }

  return { success: true }
}

/**
 * Update user password (for password reset flow)
 */
export async function updateUserPassword({ password }: UpdatePasswordOptions) {
  const { data, error } = await supabase.auth.updateUser({
    password: password,
  })

  if (error) {
    throw new Error(error.message)
  }

  return { data, success: true }
}

/**
 * Check if user session is valid for password reset
 */
export async function checkResetSession() {
  const { data: { session }, error } = await supabase.auth.getSession()
  
  if (error) {
    throw new Error(error.message)
  }

  return { session, isValid: !!session }
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = []

  if (password.length < 6) {
    errors.push('Password harus minimal 6 karakter')
  }

  if (password.length > 128) {
    errors.push('Password tidak boleh lebih dari 128 karakter')
  }

  // Check for at least one letter and one number (optional but recommended)
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /\d/.test(password)

  if (!hasLetter || !hasNumber) {
    errors.push('Password harus mengandung huruf dan angka')
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Check if two passwords match
 */
export function validatePasswordMatch(password: string, confirmPassword: string): boolean {
  return password === confirmPassword && password.length > 0
}

/**
 * Get password strength indicator
 */
export function getPasswordStrength(password: string): {
  score: number
  label: string
  color: string
  description: string
} {
  if (password.length === 0) {
    return {
      score: 0,
      label: '',
      color: 'text-text-tertiary',
      description: '',
    }
  }

  let score = 0
  const checks = {
    length: password.length >= 6,
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  }

  // Base score for length
  if (checks.length) score += 1
  if (password.length >= 8) score += 1
  if (password.length >= 12) score += 1

  // Character variety score
  const varietyCount = Object.values(checks).filter(Boolean).length
  score += Math.max(0, varietyCount - 1) // Subtract 1 because length is already counted

  if (score <= 2) {
    return {
      score,
      label: 'Lemah',
      color: 'text-error-400',
      description: 'Gunakan password yang lebih kuat',
    }
  } else if (score <= 4) {
    return {
      score,
      label: 'Sedang',
      color: 'text-warning-400',
      description: 'Password cukup baik',
    }
  } else {
    return {
      score,
      label: 'Kuat',
      color: 'text-success-400',
      description: 'Password yang sangat baik',
    }
  }
}

/**
 * Format password reset email
 */
export function getPasswordResetEmailTemplate(userEmail: string): {
  subject: string
  body: string
} {
  const subject = 'Reset Password - AI Trading Platform'
  const body = `
Halo,

Kami menerima permintaan untuk reset password akun Anda di AI Trading Platform.

Klik link berikut untuk membuat password baru:
${window.location.origin}/auth/reset-password

Link ini berlaku selama 1 jam dan hanya dapat digunakan sekali.

Jika Anda tidak meminta reset password, abaikan email ini.

Terima kasih,
Tim AI Trading Platform
  `.trim()

  return { subject, body }
}
