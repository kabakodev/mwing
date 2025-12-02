'use client'

import {
  Button,
  Field,
  Fieldset,
  For,
  Input,
  NativeSelect,
  Stack,
  Textarea,
} from '@chakra-ui/react'
import { useState } from 'react'

import {
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'

import FlashMessage from '../Message/Message'
import { db } from '@/firebase'

export default function EditProduct({ productId, productData }) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  // Pré-remplissage du formulaire
  const [formValues, setFormValues] = useState({
    productName: productData.productName || "",
    detail: productData.detail || "",
    purchasePrice: productData.purchasePrice || "",
    sellingPrice: productData.sellingPrice || "",
    category: productData.category || "",
    model: productData.model || "",
    size: productData.size || "",
    color: productData.color || "noir",
  })

  const handleChange = (e) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const purchasePrice = parseFloat(formValues.purchasePrice)
      const sellingPrice = parseFloat(formValues.sellingPrice)
      const profit = sellingPrice - purchasePrice

      const ref = doc(db, 'inventory', productId)

      await updateDoc(ref, {
        ...formValues,
        purchasePrice,
        sellingPrice,
        profit,
        lastUpdate: serverTimestamp(),
      })

      setMessage("✅ Produit modifié avec succès !")

    } catch (error) {
      console.error(error)
      setMessage("❌ Une erreur est survenue lors de la modification")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Fieldset.Root size="lg" maxW="lg" mt={8}>
        <Stack spacing={4}>
          <Fieldset.HelperText fontWeight="bold" fontSize="lg">
            Modifier le produit
          </Fieldset.HelperText>

          {/* Nom du produit */}
          <Field.Root>
            <Field.Label>Nom du produit</Field.Label>
            <Input 
              name="productName" 
              value={formValues.productName}
              onChange={handleChange}
              required 
            />
          </Field.Root>

          {/* Détails */}
          <Field.Root>
            <Field.Label>Détails</Field.Label>
            <Textarea
              name="detail"
              value={formValues.detail}
              onChange={handleChange}
              required
            />
          </Field.Root>

          {/* Prix d'achat */}
          <Field.Root>
            <Field.Label>Prix d'achat</Field.Label>
            <Input 
              name="purchasePrice" 
              type="number" 
              value={formValues.purchasePrice}
              onChange={handleChange}
              required 
            />
          </Field.Root>

          {/* Prix de vente */}
          <Field.Root>
            <Field.Label>Prix de vente</Field.Label>
            <Input 
              name="sellingPrice"
              type="number"
              value={formValues.sellingPrice}
              onChange={handleChange}
              required 
            />
          </Field.Root>

          {/* Catégorie */}
          <Field.Root>
            <Field.Label>Catégorie</Field.Label>
            <Input 
              name="category"
              value={formValues.category}
              onChange={handleChange}
            />
          </Field.Root>

          {/* Modèle */}
          <Field.Root>
            <Field.Label>Modèle</Field.Label>
            <Input 
              name="model"
              value={formValues.model}
              onChange={handleChange}
            />
          </Field.Root>

          {/* Taille */}
          <Field.Root>
            <Field.Label>Taille</Field.Label>
            <Input 
              name="size" 
              type="number"
              value={formValues.size}
              onChange={handleChange}
            />
          </Field.Root>

          {/* Couleur */}
          <Field.Root>
            <Field.Label>Couleur</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field 
                name="color"
                value={formValues.color}
                onChange={handleChange}
              >
                <For each={['noir', 'marron', 'blanc', 'rouge']}>
                  {(item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  )}
                </For>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>

          {/* Bouton */}
          <Button
            type="submit"
            colorPalette="yellow"
            variant={"outline"}
            p={"2"}
            mt={4}
            alignSelf="flex-start"
            isLoading={loading}
          >
            Modifier
          </Button>
        </Stack>
      </Fieldset.Root>

      {message && (
        <FlashMessage 
          message={message} 
          variant={"success"} 
          onClose={() => setMessage('')}
        />
      )}
    </form>
  )
}
