let pin = "1234";
let balance = 5000;
let attempts = 0;
let enteredPin;

while (attempts < 3) {
    enteredPin = prompt("Enter your PIN:");

    if (enteredPin === pin) {
        break;
    } else {
        attempts++;
        alert(`Incorrect PIN! Remaining attempts: ${3 - attempts}`);
    }
}

if (attempts === 3) {
    alert("Account is locked. Please contact the bank.");
} else {

    let choice = prompt(
        "1- Withdraw\n2- Deposit\n3- Check Balance\n4- Change PIN"
    );

    if (choice == 1) {
        let amount = Number(prompt("Enter amount to withdraw:"));

        if (amount > 0 && amount <= balance) {
            balance -= amount;
            alert(`Withdrawal successful.\nCurrent Balance: ${balance}`);
        } else {
            alert("Insufficient balance or invalid amount.");
        }
    }

    else if (choice == 2) {
        let amount = Number(prompt("Enter amount to deposit:"));

        if (amount > 0) {
            balance += amount;
            alert(`Deposit successful.\nCurrent Balance: ${balance}`);
        } else {
            alert("Deposit amount must be greater than zero.");
        }
    }

    else if (choice == 3) {
        alert(`Current Balance: ${balance}`);
    }

    else if (choice == 4) {
        let newPin = prompt("Enter new 4-digit PIN:");

        if (newPin.length === 4 && !isNaN(newPin)) {
            pin = newPin;
            alert("PIN changed successfully.");
        } else {
            alert("PIN must contain exactly 4 digits.");
        }
    }

    else {
        alert("Invalid choice.");
    }
}