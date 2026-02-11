
import alunos from '../public/alunos.json';
import './App.css'
import AlunoCard from './components/AlunoCard/AlunoCard'
function App() {

  return (

    <div>
      {alunos.map((aluno, index) => (
        <AlunoCard key={index} nome={aluno.nome} idade={aluno.idade} curso={aluno.curso} />
      ))}
    </div>
  );
    

   
}

export default App
