class BankAccount {

    #balance = 0;

    constructor(amount) {
        if (amount < 0) {
            throw new Error("Отрицательный баланс для иннициализации счета");
        }
        this.#balance = amount;
    }

    get getBalance () {
        return this.#balance;
    }

    set setBalance (amount) {
        this.#balance = amount;
    }

    deposit(cash) {
        if (cash <= 0) {
            throw new Error("Сумма для депозита должна быть больше 0");
        }
        return this.#balance += cash;
    }

    withdraw(cash) {
        if (cash <= 0) {
            throw new Error("Сумма для снятия должна быть больше 0");
        }
        if (this.#balance - cash < 0) {
            throw new Error("Сумма для снятия должна быть больше баланса счета");
        }
        return this.#balance -= cash;
    }
}

let account = new BankAccount(500);
console.log(account.getBalance); // 500

account.deposit(200);
console.log(account.getBalance); // 700

account.withdraw(100);
console.log(account.getBalance); // 600

account.setBalance = 1000;
console.log(account.getBalance); // 1000