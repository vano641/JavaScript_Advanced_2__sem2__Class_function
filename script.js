class User {

    userName = '';
    userSecondName = '';

    constructor(name, secondname) {
        this.userName = name;
        this.userSecondName = secondname;
    }
}

class PremiumUser extends User {
    premiumAccountDate = null;

    constructor(name, secondname) {
        super(name, secondname);
    }

    setpremiumAccount(){
        this.premiumAccountDate = new Date().setFullYear(new Date().getFullYear() + 1); // уст. срок действия на год вперед
    }
}

class RegularUser extends User {

    constructor(name, secondname) {
        super(name, secondname);
    }
}

function getAccountInfo(user) {
    if (user instanceof PremiumUser) {
        // плюсует год к сегодняшнему дню
        return `${new Date(user.premiumAccountDate).toLocaleDateString()}, ${user.userName}, ${user.userSecondName}` ?? 'Инфа. отсутствует'
    } else if (user instanceof RegularUser) {
        return `Без премиум ${user.userName}, ${user.userSecondName}`;
    } else {
        return 'Тип пользователя не определен';
    }
}


const user = new User('Ivan', 'Mysovsky');
console.log(user);

const userPremium = new PremiumUser('Artem', 'Mysov');
console.log(userPremium);

const userRegular = new RegularUser('Kristina', 'Kysakina');
console.log(userRegular);

userPremium.setpremiumAccount();
console.log(getAccountInfo(user));
console.log(getAccountInfo(userPremium));
console.log(getAccountInfo(userRegular));


