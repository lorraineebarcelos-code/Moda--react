import { useState } from 'react'
import Moda from './assets/Data/Moda'
import './App.css'
import Modacard from './assets/Components/Modacard/Modacard'
import ModaButton from './assets/Components/ModaButton/ModaButton'

function App(){
   const [listaModa, setListaModa] = useState([
      { nome: "Vestidos", estagio: 1, imagem: Moda['Vestidos'].imagem },
      { nome: "Sapatos", estagio: 1, imagem: Moda['Sapatos'].imagem },
      { nome: "Calças", estagio: 1, imagem: Moda['Calças'].imagem },
      { nome: "Blusas", estagio: 1, imagem: Moda['Blusas'].imagem },
      { nome: "Acessórios", estagio: 1, imagem: Moda['Acessórios'].imagem }
   ])

   const comprar = (nome) => {
      alert(`Comprar ${nome}`)
   }

   return (
      <div className="App">
         <header className="appHeader">
            <h1 className="logoTitle">Moda</h1>
            <p>Escolha um item abaixo:</p>
         </header>

         <section className="cardsGrid">
            {listaModa.map((item) => (
               <Modacard
                  key={item.nome}
                  nome={item.nome}
                  imagem={item.imagem}
                  estagio={item.estagio}
                  comprar={() => comprar(item.nome)}
               />
            ))}
         </section>

         <footer className="appFooter">
            <ModaButton titulo="Ver mais produtos" cor="#1d4ed8" corDaLetra="#ffffff" />
         </footer>
      </div>
   )
}

export default App
