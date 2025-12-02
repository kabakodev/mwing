"use client"
import { db } from "@/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";


const useGetDocs = (collectionName, Query) => {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Reference de la collection
        const animeRef = collection(db, collectionName);
        // Requete
        const q = query(animeRef, orderBy("createdAt", "desc"));
        // Récuperation des documents
        const querySnapshot = await getDocs(q);
        const datas = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        // Stockage des documents dans mon tableau docs
        setDocs(datas);
        // Vérifier si les données proviennent du cache
    if (querySnapshot.metadata.fromCache) {
      console.log('Données récupérées depuis IndexedDB (cache)');
    } else {
      console.log('Données récupérées depuis Firestore (réseau)');
    }
      } catch (error) {
        setError(error);
      }  finally {
        setLoading(false); // Fin du chargement, que la requête réussisse ou échoue
      }
    };
      fetchData();
  }, [collectionName, Query]);

  return { docs, loading, error };
};

export default useGetDocs;