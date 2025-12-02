"use client"

import {
  ActionBar,
  Button,
  Checkbox,
  Kbd,
  Portal,
  Table,
} from "@chakra-ui/react"
import { useState } from "react"

const ProductList = ({ items }) => {
  const [selection, setSelection] = useState([])

  const hasSelection = selection.length > 0
  const indeterminate = hasSelection && selection.length < items.length

  const rows = items.map((item) => (
    <Table.Row
      key={item.productName}
      bg={selection.includes(item.productName) ? "gray.800" : "gray.900"}
      _hover={{ bg: "gray.800", cursor: "pointer" }}
      borderBottom="1px solid"
      borderColor="gray.700"
      transition="0.2s"
    >
      <Table.Cell>
        <Checkbox.Root
          size="sm"
          aria-label="Select row"
          checked={selection.includes(item.productName)}
          onCheckedChange={(changes) => {
            setSelection((prev) =>
              changes.checked
                ? [...prev, item.productName]
                : prev.filter((productName) => productName !== item.productName)
            )
          }}
        >
          <Checkbox.HiddenInput />
          <Checkbox.Control />
        </Checkbox.Root>
      </Table.Cell>

      <Table.Cell fontWeight="600">{item.productName}</Table.Cell>
      <Table.Cell opacity="0.8">{item.category}</Table.Cell>
      <Table.Cell color="teal.300" fontWeight="bold">
        ${item.sellingPrice}
      </Table.Cell>
    </Table.Row>
  ))

  return (
    <>
      <Table.Root
        variant="outline"
        bg="gray.900"
        borderRadius="lg"
        border="1px solid"
        overflow="hidden"
        boxShadow="lg"
      >
        <Table.Header bg="gray.800" color="gray.200" px={"1.5"}>
          <Table.Row>
            <Table.ColumnHeader w="6">
              <Checkbox.Root
                size="sm"
                aria-label="Select all rows"
                checked={indeterminate ? "indeterminate" : selection.length > 0}
                onCheckedChange={(changes) => {
                  setSelection(
                    changes.checked ? items.map((item) => item.productName) : []
                  )
                }}
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control />
              </Checkbox.Root>
            </Table.ColumnHeader>

            <Table.ColumnHeader fontWeight="700" color="yellow.200">Produit</Table.ColumnHeader>
            <Table.ColumnHeader fontWeight="700" color="yellow.200">Catégorie</Table.ColumnHeader>
            <Table.ColumnHeader fontWeight="700" color="yellow.200">Prix</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>{rows}</Table.Body>
      </Table.Root>

      {/* Action Bar */}
      <ActionBar.Root open={hasSelection}>
        <Portal>
          <ActionBar.Positioner>
            <ActionBar.Content
              bg="gray.800"
              borderTop="1px solid"
              borderColor="gray.700"
              backdropFilter="blur(8px)"
            >
              <ActionBar.SelectionTrigger>
                {selection.length} sélectionné(s)
              </ActionBar.SelectionTrigger>

              <ActionBar.Separator />

              <Button variant="outline" size="sm" colorPalette="red">
                Delete <Kbd ml="2">⌫</Kbd>
              </Button>

              <Button variant="outline" size="sm" colorPalette="blue">
                Share <Kbd ml="2">T</Kbd>
              </Button>
            </ActionBar.Content>
          </ActionBar.Positioner>
        </Portal>
      </ActionBar.Root>
    </>
  )
}

export default ProductList
