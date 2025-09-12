import Link from "next/link";
export default function Page() {
    const DATAS = [
        { id: 1, title: "Naruto", rank: 1, statut: "terminé" },
        { id: 2, title: "One Piece", rank: 2, statut: "en cours" },
        { id: 3, title: "Attack on Titan", rank: 3, statut: "terminé" }
    ]
    return <>
        <h1>Voici mes articles</h1>
        <ol>
            {DATAS.map((data) => (
                <li key={data.id}>
                   {data.title} - {data.rank} {data.rank === 1 ? "er" : "ème"} - la diffusion est {data.statut} - <Link href={`/Articles/${data.id}`}>Voir detail</Link>
                </li>
            ))}
        </ol>
    </>
}