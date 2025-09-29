const inputEl = document.querySelector('#inputNumber');
const buttonEl = document.querySelector('#checkButton');
const commentEl = document.querySelector('#comment');

function checkInput(inputEl, buttonEl) {
    buttonEl.addEventListener('click', ev => {
        try {
            const inputData = inputEl.value; // присваиваем в переменную значение введенное с клавиатуры
            if (isNaN(inputData) === false) {
                commentEl.textContent = 'введено число';
            }
            else {
                throw new Error("введено не число");
            }
        } catch (error) {
            commentEl.textContent = error.message;
        }
    })
}

checkInput(inputEl, buttonEl);
