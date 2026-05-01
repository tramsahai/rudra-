// this file creates our connection to supabase
// we set it up once here and import it everywhere else in the app
// think of this like plugging in the phone line - you only do it once

import { createClient } from '@supabase/supabase-js'
import * as SecureStore from 'expo-secure-store'

// we grab our url and key from the .env file
// these are the only supabase values allowed in client code
const url = process.env.EXPO_PUBLIC_SUPABASE_URL!
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!

// this is a custom storage adapter that uses expo-secure-store
// instead of the default storage which is not secure
// think of it like swapping a regular lock for a vault lock
const SecureStoreAdapter = {
  // this gets a value we saved before
  getItem: (key: string) => {
    return SecureStore.getItemAsync(key)
  },
  // this saves a value securely on the device
  setItem: (key: string, value: string) => {
    return SecureStore.setItemAsync(key, value)
  },
  // this deletes a saved value
  removeItem: (key: string) => {
    return SecureStore.deleteItemAsync(key)
  },
}

// this creates the actual supabase client that we use everywhere
// we pass in our url, our key, and our secure storage adapter
export const supabase = createClient(url, key, {
  auth: {
    // use our secure storage instead of the default unsafe storage
    storage: SecureStoreAdapter,
    // automatically refresh the login session before it expires
    autoRefreshToken: true,
    // keep the user logged in when they reopen the app
    persistSession: true,
    // we handle auth redirects ourselves in expo
    detectSessionInUrl: false,
  },
})