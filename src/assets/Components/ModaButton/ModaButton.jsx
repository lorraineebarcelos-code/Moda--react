import './Button.css'

function ModaButton({titulo='Botão Padrão', cor='white', corDaLetra='black'}){
    return (
        <button
        className="modaButton" 
        style={{backgroundColor: cor, color: corDaLetra}}>
         {titulo}
        </button>
    )
}

export default ModaButton