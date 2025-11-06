import { supabase } from './supabase-client'

export interface OAuthUser {
  id: string
  email: string
  user_metadata: {
    full_name?: string
    avatar_url?: string
  }
}

export const signInWithGoogle = async (): Promise<{ user: OAuthUser | null; error: Error | null }> => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/(auth)/callback`,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    })

    if (error) {
      throw error
    }

    // Supabase akan menghandle redirect otomatis, jadi kita return data jika ada
    return { user: data.user as OAuthUser, error: null }
  } catch (error) {
    console.error('Google OAuth error:', error)
    return { user: null, error: error as Error }
  }
}

export const signOut = async (): Promise<{ error: Error | null }> => {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    return { error: null }
  } catch (error) {
    return { error: error as Error }
  }
}

export const getCurrentUser = (): Promise<{ user: OAuthUser | null; error: Error | null }> => {
  return new Promise(async (resolve) => {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error) throw error
      resolve({ user: user as OAuthUser, error: null })
    } catch (error) {
      resolve({ user: null, error: error as Error })
    }
  })
}

export const onAuthStateChange = (callback: (user: OAuthUser | null) => void) => {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(session?.user as OAuthUser || null)
  })
}

/**
 * Send password reset email
 */
export const sendPasswordResetEmail = async (options: { email: string; redirectTo: string }): Promise<void> => {
  const { error } = await supabase.auth.resetPasswordForEmail(options.email, {
    redirectTo: options.redirectTo,
  })

  if (error) {
    throw error
  }
}

/**
 * Update user password
 */
export const updateUserPassword = async (newPassword: string): Promise<void> => {
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  })

  if (error) {
    throw error
  }
}