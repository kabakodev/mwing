
import Link from "next/link";
import styles from "./page.module.css";

const fetchDatas = async () => {
  const res = await fetch("http://localhost:4000/articles", {
    next:{
      revalidate: 0,
    },
  })
  const data = await res.json()
  return data
}

export default async function Home() {
  const articles = await fetchDatas()
  return (
    <div className="container">
     {articles.map((article) => (
      <Link href={`articles/${article.id}`} key={article.id}>
      <div className="carte">
       {article.id} {article.titre}
      </div>
      </Link>
     ))}
     <Link href="/articles/create">Ajouter un article</Link>
    </div>
    
  );
}
