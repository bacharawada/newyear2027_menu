// Une bouchée sur le fil : son écrin rond (photo, ou assiette noire vide s'il n'y a pas d'image) et son texte.
export default function Piece({ plat, index, image, surClic }) {
  return (
    <li className="piece" style={{ '--i': index }} onClick={surClic}>
      <div className="ecrin">
        {image ? (
          <img src={image} alt="" width="800" height="800" loading="lazy" decoding="async" />
        ) : (
          <span className="vide" aria-hidden="true" />
        )}
      </div>
      <div className="texte">
        <h3>{plat.nom}</h3>
        {plat.description && <p>{plat.description}</p>}
      </div>
    </li>
  )
}
