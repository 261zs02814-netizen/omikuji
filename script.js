const fortunes = [
    "🎉 大吉",
    "😊 中吉",
    "😄 小吉",
    "🙂 吉",
    "😅 末吉",
    "😢 凶"
];

const button = document.getElementById("drawButton");
const result = document.getElementById("result");

button.addEventListener("click", function () {

    const random = Math.floor(Math.random() * fortunes.length);

    result.textContent = fortunes[random];

});