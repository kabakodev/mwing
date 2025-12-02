"use client"
import useGetDocs from "@/app/components/Hooks/useGetDocs";
import ProductList from "@/app/components/ProductList/ProductList";
import { Box, Container } from "@chakra-ui/react";
import Link from "next/link";

export default function Products() {
  const { docs } = useGetDocs('inventory')
    return<>
    <Box p={"2"}>

      <Box bg={"yellow.500"} roundedTop={"lg"} p="1">
        <h1>Liste des produits</h1>
        <Link href={"/admin/inventaire/addproduct"}>Ajouter produit</Link>
      </Box>
      
      <Box bg={"gray.500"}>
    {docs && <ProductList items={docs}/>}
    </Box>


    </Box>
  </>
}