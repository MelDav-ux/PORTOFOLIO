import Layout from '../components/Layout'
import CarteProjet from '../components/CarteProjet'

export default function Home() {
  return (
    <Layout>
      <h1>Bienvenue dans mon univers créatif</h1>
      <CarteProjet
        titre="Portfolio interactif"
        description="Une vitrine visuelle inspirée du pagne et du balafon"
        image="/images/balafon.png"
        anecdote="Ce projet est né d’un souvenir d’enfance à Gonzagueville..."
      />
    </Layout>
  )
}
