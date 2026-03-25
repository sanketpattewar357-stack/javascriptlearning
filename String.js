function searchItem(itemName) {
    console.log(`Searching item with name ${itemName}`);
    return `item-${itemName.toLowerCase()}`;
}

function addToCart(itemId) {
    console.log(`Adding item with id as ${itemId} to the cart`);
    return `cart-${itemId}`;
}

function checkOutCart(cartId) {
    console.log(`Checking out items placed in cartId ${cartId}`);
    return `checkout-${cartId}`;
}

function makePayment(checkoutId) {
    console.log(`Making payment for checkout id as ${checkoutId}`);
    return `Payment id generated is: ${checkoutId}`;
}

const itemId = searchItem('iPhone');
const cartId = addToCart(itemId);
const checkoutId = checkOutCart(cartId);
const paymentId = makePayment(checkoutId);

function calculate(a, b, fn) {
    console.log('First line');
    console.log('Second line');
    fn(a, b);
}
