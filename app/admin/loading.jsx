import { Box, Container, Flex, Spinner, Text, VStack } from "@chakra-ui/react";

export default function Loading() {
return<>
<Box w={"100%"} h={"100%"}>
    <Flex justify={"center"} align={"center"}>
 <VStack colorPalette="yellow">
      <Spinner color="colorPalette.600" />
      <Text color="colorPalette.600">Loading...</Text>
    </VStack>
    </Flex>
</Box>
</>
}