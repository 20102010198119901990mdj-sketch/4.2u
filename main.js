const tests = [
    "Привет",
    "",
    "Привет, Как твои дела, что делаешь"
];

function fakeApiServer(message) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (message.length > 20) {
                reject(new Error("Текст слишком длинный"));
            } else {
                resolve({
                    status: "ok",
                    message: message
                });
            }
        }, 1000);
    });
}

function sendNotification(message) {
    if (message === "") {
        throw new Error("Текст, уведомления не может быть пустым");
    }

    return fakeApiServer(message);
}

tests.forEach(text => {
    Promise.resolve()
        .then(() => sendNotification(text))
        .then(response => {
            console.log("Отправлено");
            console.log(response);
        })
        .catch(error => {
            console.log(`Ошибка при отправки уведомления ${error.message}`);
        })
        .finally(() => {
            console.log("Очистка буфера отправки");
        });
});