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
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'

import FlashMessage from '../Message/Message'
import { db } from '@/firebase'

export default function AddProduct() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const purchasePrice = parseFloat(data.purchasePrice)
      const sellingPrice = parseFloat(data.sellingPrice)
      const profit = sellingPrice - purchasePrice

      const productRef = collection(db, 'inventory')

      // Vérifie si le produit existe déjà
      const q = query(productRef, where('productName', '==', data.productName))
      const querySnapshot = await getDocs(q)

      if (!querySnapshot.empty) {
        // Produit existant → mise à jour quantité
        const existingDoc = querySnapshot.docs[0]
        const existingData = existingDoc.data()

        await updateDoc(doc(db, 'inventory', existingDoc.id), {
          stockQte: (existingData.stockQte || 0) + 1,
          profit,
          lastUpdate: new Date().toISOString(),
        })
           setMessage("✅ Produit mis à jour")
      } else {
        // Nouveau produit → ajout
        await addDoc(productRef, {
          ...data,
          purchasePrice,
          sellingPrice,
          profit,
          stockQte: 1,
          createdAt: serverTimestamp(),
        })
        setMessage("✅ Produit ajouté")
      }

      e.target.reset()
    } catch (error) {
      setMessage("✅ Erreur est survenue")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Fieldset.Root size="lg" maxW="lg" mt={8}>
        <Stack spacing={4}>
          <Fieldset.HelperText fontWeight="bold" fontSize="lg">
            Ajouter un produit
          </Fieldset.HelperText>

          {/* Nom du produit */}
          <Field.Root>
            <Field.Label>Nom du produit</Field.Label>
            <Input name="productName" required />
          </Field.Root>

          {/* Détails du produit */}
          <Field.Root>
            <Field.Label>Détails</Field.Label>
            <Textarea
              name="detail"
              placeholder="Décrivez brièvement le produit..."
              required
              resize="vertical"
            />
          </Field.Root>

          {/* Prix d'achat */}
          <Field.Root>
            <Field.Label>Prix d'achat</Field.Label>
            <Input name="purchasePrice" type="number" required />
          </Field.Root>

          {/* Prix de vente */}
          <Field.Root>
            <Field.Label>Prix de vente</Field.Label>
            <Input name="sellingPrice" type="number" required />
          </Field.Root>

          {/* Catégorie */}
          <Field.Root>
            <Field.Label>Catégorie</Field.Label>
            <Input name="category" />
          </Field.Root>

          {/* Modèle */}
          <Field.Root>
            <Field.Label>Modèle</Field.Label>
            <Input name="model" />
          </Field.Root>

          {/* Taille */}
          <Field.Root>
            <Field.Label>Taille</Field.Label>
            <Input name="size" type="number" />
          </Field.Root>

          {/* Couleur */}
          <Field.Root>
            <Field.Label>Couleur</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field name="color">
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
            Ajouter
          </Button>
        </Stack>
      </Fieldset.Root>
        {message && <FlashMessage message={message} variant={"success"} onClose={() => setMessage('')}/>}
    </form>
  
  )
}
