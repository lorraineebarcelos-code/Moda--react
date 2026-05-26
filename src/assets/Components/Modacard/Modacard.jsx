import './Modacard.css'

function Modacard({ nome, imagem, comprar }){
    const displayName = nome ? nome[0].toUpperCase() + nome.slice(1) : ''
    return (
         <div className='cardModa'>
            <img src={imagem} width={200} height={210} alt={displayName} title={displayName} />
            <h2>{displayName}</h2>
            <p>Selecione para ver mais detalhes e ofertas.</p>
            <button onClick={() => comprar()}>Clique aqui!</button>
          </div>
    )
}
export default Modacard
