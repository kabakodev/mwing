'use client'

import { ChakraProvider, defaultSystem } from '@chakra-ui/react'

export default function Providers({ children }) {
  // ✅ depuis Chakra v3, on passe le thème "defaultSystem"
  return <ChakraProvider value={defaultSystem}>
  {children}
  </ChakraProvider>
}
