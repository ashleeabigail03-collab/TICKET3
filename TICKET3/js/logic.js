function calculateDiscount() {
    try {
        let amountInput = document.getElementById("amount").value;

        if (!amountInput) {
            throw new Error("Please enter an amount");
        }

        let purchaseAmount = parseFloat(amountInput);
        let hasCoupon = document.getElementById("coupon").checked;

        if (isNaN(purchaseAmount) || purchaseAmount < 0) {
            throw new Error("Invalid purchase amount");
        }

        let discount = 0;

        if (purchaseAmount > 100) {
            discount += 0.20;
        } else if (purchaseAmount > 50) {
            discount += 0.10;
        }

        if (hasCoupon) {
            discount += 0.05;
        }

        let finalPrice = purchaseAmount - (purchaseAmount * discount);

        let result = document.getElementById("result");

        result.style.color = "lightgreen";
        result.innerText = `Final Price: $${finalPrice.toFixed(2)} (Discount: ${discount * 100}%)`;

    } catch (error) {
        let result = document.getElementById("result");
        result.style.color = "red";
        result.innerText = error.message;
    }
}