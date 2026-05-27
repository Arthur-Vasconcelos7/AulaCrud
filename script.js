// funcao para obter clientes 
function obterClientes(){
    return JSON.parse(localStorage.getItem("Clientes")) || [];
}