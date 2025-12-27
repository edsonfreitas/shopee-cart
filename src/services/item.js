
//Casos de uso dos itens

//criar item com subtotal certo
async function createItem(name, price, quantity){
  // Criamos o novo objeto com as propriedades e o cálculo do subtotal
  return{
    // Gera um ID simples baseado no tamanho atual
    name: name,
    price: price,
    quantity: quantity,
    subtotal: () => price * quantity,
  };
}

export default createItem;
