
const fetchDataId = async (id) => {
    const res = await fetch(`http://localhost:4000/articles/${id}`)
    const data = await res.json()
    return data
}
export default async function Page({params}) {
    const article = await fetchDataId(params.id)
    return<>
    <h1>{article.id}. {article.titre}</h1>
    <p>{article.contenu}</p>
    <p>Artcile écrit par {article.auteur} le {article.date}</p>
    </>
}