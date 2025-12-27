import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWishlist = [];

console.log("Hello, Shopee Cart!");
console.log("-------Itens do meu carrinho--------");
const item1 = await createItem("Smartphone", 3000, 1);
const item2 = await createItem("Notebook", 4500, 3);
console.log("Subtotal do Smartphone: R$ " + item1.subtotal());
console.log("Subtotal do Notebook: R$ " + item2.subtotal());

await cartService.addItemToCart(myCart, item1);
await cartService.addItemToCart(myCart, item2);

await cartService.removeItem(myCart, item2)
await cartService.removeItem(myCart, item2)
await cartService.displayCart(myCart)
console.log("--------''--------");
myWishlist.push(item2);
await cartService.calculateTotal(myCart);
console.log("--------''--------");
console.log("MinhaLista de Desejos:", myWishlist);
console.log("Deletando item")
await cartService.deleteItem(myCart, item1.name)
await cartService.deleteItem(myCart, item2.name)
await cartService.calculateTotal(myCart);
