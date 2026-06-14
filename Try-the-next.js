//the premium and reguler costomber calculation 
//i would like to reverse engineering deeply at my home 
let amount = 1000; 
let customerType = "Premium"; // Can be "Premium" or "Regular"
let hasCoupon = true; // Can be true or false

let discountPercentage = 0;

// 2. Determine the discount percentage using if-else conditions
if (customerType === "Premium") {
    if (amount >= 10000) {
        discountPercentage = 0.20; // 20%
    } else {
        discountPercentage = 0.10; // 10%
    }
} else if (customerType === "Regular") {
    if (amount >= 10000) {
        discountPercentage = 0.10; // 10%
    } else {
        discountPercentage = 0; // No discount for regular under 10k
    }
}

// 3. Calculate the amount after the percentage discount
let discountAmount = amount * discountPercentage;
let finalAmount = amount - discountAmount;

// 4. Apply the coupon if available
if (hasCoupon === true) {
    finalAmount = finalAmount - 500;
}

// 5. Display the final result
console.log("Final Payable Amount: Rs. " + finalAmount);
