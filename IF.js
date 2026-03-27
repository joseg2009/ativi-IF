function gerarBoletim() 
{
    // Criando um objeto com 3 propriedades baseadas nos inputs
    
         const pokemon = {
        
                 Nome: document.getElementById('inputNome').value,
        
                 Tipo: document.getElementById('inputTipo').value,
        
                 Level: Number(document.getElementById('inputLevel').value)

          };

    
        console.log("pokemon", pokemon);

}

