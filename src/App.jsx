import './App.css'
import Films from './pages/Films'

function App() {
  
  return (
    <Films></Films>
  )
}

export default App

// const [nome, setNome] = useState("");

//   return (
//     <div>
//       <input value={nome} onChange={e => setNome(e.target.value)} placeholder='seu nome' />
//       <p>Olá, { nome || "visitante"}!</p>
//     </div>
//   )