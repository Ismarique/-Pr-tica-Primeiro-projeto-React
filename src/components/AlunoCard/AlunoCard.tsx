import './AlunoCard.css'

type AlunoCardProps = {
    nome: string,
    idade: number,
    curso: string
}

function AlunoCard({ nome, idade, curso }: AlunoCardProps) {
  return (
    <section className="card">
      <h2>{nome}</h2>
      <p>idade: {idade}</p>
      <p>curso: {curso}</p>
    </section>
  );
}

export default AlunoCard;


