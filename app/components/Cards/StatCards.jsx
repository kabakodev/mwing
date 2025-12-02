'use client'
import { Badge, Card, FormatNumber, HStack, Stat } from '@chakra-ui/react'

const StatCard = ({ title, value, subtitle }) => {
  return (
    <Card.Root
      variant="subtle"
      colorPalette="teal"
      bg="gray.700"        // ✅ fond sombre profond
      borderColor="gray.600"
      _hover={{ bg: 'gray.600', transition: '0.2s ease-in-out' }}
      p={5}
      rounded="xl"
      shadow="md"
    >
      <Stat.Root color="whiteAlpha.900">
        <Stat.Label fontSize="sm" color="gray.400">
          {title}
        </Stat.Label>

        <HStack justify="space-between" align="center">
          <Stat.ValueText fontSize="2xl" fontWeight="bold" color="white">
            <FormatNumber value={value} />
          </Stat.ValueText>

         
        </HStack>

        <Stat.HelpText mt={1}>
          <Badge
            colorPalette="green"
            variant="subtle"
            fontSize="0.8rem"
            px={2}
            py={1}
            rounded="md"
          >
            <Stat.UpIndicator />
            {subtitle}
          </Badge>
        </Stat.HelpText>
      </Stat.Root>
    </Card.Root>
  )
}

export default StatCard
