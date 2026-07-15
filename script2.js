// Customer Information
let customerName = prompt("Enter customer name:");
let category = prompt("Enter product category:");
let price = Number(prompt("Enter product price:"));
let quantity = Number(prompt("Enter quantity:"));
let coupon = prompt("Enter coupon code:");
let payment = prompt("Enter payment method:");

// Calculate subtotal
let subtotal = price * quantity;

// Category Discount
let categoryDiscount = 0;

if (category.toLowerCase() === "electronics") {
    categoryDiscount = subtotal * 0.10;
}
else if (category.toLowerCase() === "clothes") {
    categoryDiscount = subtotal * 0.15;
}
else if (category.toLowerCase() === "books") {
    categoryDiscount = subtotal * 0.05;
}

// After category discount
let total = subtotal - categoryDiscount;

// Coupon Discount
let couponDiscount = 0;

if (coupon.toUpperCase() === "SAVE10") {
    couponDiscount = total * 0.10;
}
else if (coupon.toUpperCase() === "SAVE20") {
    couponDiscount = total * 0.20;
}

total -= couponDiscount;

// Payment Discount
let paymentDiscount = 0;

if (payment.toLowerCase() === "visa") {
    paymentDiscount = total * 0.05;
}

total -= paymentDiscount;

if (total < 0) {
    total = 0;
}

// VAT
let vat = total * 0.14;
let finalBill = total + vat;

// Invoice
alert(
`Customer Name: ${customerName}
Category: ${category}
Price: ${price}
Quantity: ${quantity}

Subtotal: ${subtotal}
Category Discount: ${categoryDiscount}
Coupon Discount: ${couponDiscount}
Payment Discount: ${paymentDiscount}

VAT: ${vat.toFixed(2)}
Final Bill: ${finalBill.toFixed(2)}`
);