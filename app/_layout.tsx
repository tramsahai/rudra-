// this is the root layout - it wraps every single screen in the app
// think of it like the frame of a house, every room sits inside it
// it sets up our navigation, our data fetching, and our global styles

import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { StyleSheet } from 'react-native'

// we create one query client for the whole app
// this manages all our data fetching and caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // wait 1 minute before considering data stale
      staleTime: 1000 * 60,
      // retry failed requests twice before showing an error
      retry: 2,
    },
  },
})

// this is the root layout component that wraps everything
export default function RootLayout() {
  return (
    // gesture handler is needed for swipe gestures and bottom sheets
    <GestureHandlerRootView style={styles.container}>
      {/* query client provider gives every screen access to data fetching */}
      <QueryClientProvider client={queryClient}>
        {/* status bar is dark because our app is dark */}
        <StatusBar style="light" backgroundColor="#0a0a0a" />
        {/* stack is our navigation container */}
        <Stack
          screenOptions={{
            // dark background everywhere
            contentStyle: { backgroundColor: '#0a0a0a' },
            headerStyle: { backgroundColor: '#0a0a0a' },
            headerTintColor: '#ffffff',
            headerTitleStyle: { fontWeight: 'bold' },
            // no header by default, screens can add their own
            headerShown: false,
          }}
        >
          {/* the main tabs screen - this is what logged in users see */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          {/* the auth screen - this is what logged out users see */}
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        </Stack>
      </QueryClientProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  // make the gesture handler fill the whole screen
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
})