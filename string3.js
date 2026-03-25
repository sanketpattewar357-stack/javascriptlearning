function searchItem(itemname, fn1) {
    console.log(`Searching for item ${itemname}`);
    const itemId = `item-${itemname.toLowerCase()}`;
    fn1(itemId, checkoutCart);
}

function addToCart(itemId, fn2) {
    console.log(`Adding item with id as ${itemId} to the cart`);
    const cartId = `cart-${itemId}`;
    fn2(cartId, makePayment);
}

function checkoutCart(cartId, fn3) {
    console.log(`Checking out items placed in cartId ${cartId}`);
    const checkoutId = `checkout-${cartId}`;
    fn3(checkoutId);
}

function makePayment(checkoutId) {
    console.log(`Making payment for checkout id as ${checkoutId}`);
    return `Payment id generated is: ${checkoutId}`;
}

searchItem("iphone", addToCart);

const name1 = "John Doe";
console.log(name1.at(0)); 