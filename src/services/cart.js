//quais ações podem ser realizadas no carrinho de compras

/* Casos de uso
  -> Adicionar item ao carrinho
  -> Deletar item do carrinho
  -> Remover item do carrinho
  -> Calcular o total do carrinho
  -
*/

//✔ Adicionar item ao carrinho
async function addItemToCart(userCart, item) {
  // Lógica para adicionar item ao carrinho
  userCart.push(item);
}
// -> Calcular o total do carrinho
async function calculateTotal(userCart) {
  console.log("\n Shopee Cart TOTAL IS:");
  const total = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log("🛒Total do carrinho: R$ " + total);
  return total;
}

//-> Deletar item do carrinho
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}
//Display cart
async function displayCart(userCart) {
  console.log("\n Shopee cart list: ");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${
        item.quantity
      }x| Subtotal = ${item.subtotal()}`
    );
  });
}
//-> ✔ Remover 1 item do carrinho
async function removeItem(userCart, item) {
  // 1. Encontrar o indice do item
  const indexFound = userCart.findIndex((elem) => elem.name === item.name);

  //2. Caso não encotre o item
  if (indexFound == -1) {
    console.log("Item não encontrado");
    return;
  }

  //3. Item > 1 subtrair um item, item = 1 deletar item
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }

  //4. Item = 1 deletar o item
  if (userCart[indexFound].quantity === 1) {
    userCart.splice(indexFound, 1);
    return;
  }
}
/* OU Assim
async function removeItem(userCart, index){
  //trasforma o indice visual do usuario, para o Indice do backend
  const deleteIndex = (index - 1)
  //é maior que zero e se é menor que o tamanho do carrinho
  if(index >= 0 || index < userCart.length){
    userCart.splice(deleteIndex, 1)
  }
}
*/

export { addItemToCart, calculateTotal, deleteItem, displayCart, removeItem };
