import styles from '../styles/CarteProjet.module.css' 
import Image from 'next/image'

interface CarteProjetProps {
  titre: string
  description: string
  image: string
  anecdote: string
}

export default function CarteProjet({ titre, description, image, anecdote }: CarteProjetProps) {
  return (
    <div className={styles.carte}>
      <Image src={image} alt={titre} width={300} height={200} />
      <h2>{titre}</h2>
      <p>{description}</p>
      <blockquote>{anecdote}</blockquote>
    </div>
  )
}
