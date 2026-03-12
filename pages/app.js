const btn = document.querySelector('button[type="submit"]');
const form = document.querySelector('form');

if (btn && form) {
    btn.addEventListener("click", (e) => {
        // Перевіряємо, чи заповнені всі обов'язкові поля
        if (form.checkValidity()) {
            const oldText = btn.textContent;
            btn.textContent = "ТИ НАТИСНУВ(ЛА) МЕНЕ!! ❤";
            setTimeout(() => (btn.textContent = oldText), 1000);
        }
    });
}