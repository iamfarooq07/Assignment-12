class bankAccount {
    constructor(owner, balance) {
        this.owner = owner,
            this.balance = balance
    }

    // deposit method
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`${amount} deposited. New balance: ${this.balance}`);

        }
    }

    // Withdrow
    withdrow(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount
            console.log(`${amount} withdrawn. New balance: ${this.balance}`);
        }
    }

    // Balance Account
    newBalance() {
        console.log(`Your Current balance is ${this.balance}`);
        return this.balance;

    }
}
const account1 = new bankAccount("Muhammad Farooq", 5000);

account1.newBalance();
account1.deposit(10000);
account1.withdrow(14000);
account1.newBalance();