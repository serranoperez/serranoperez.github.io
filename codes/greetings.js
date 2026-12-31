document.addEventListener("DOMContentLoaded", function(event) {
    var greetings = [
        {greeting: "Hola, extraño", language: "spanish"},
        {greeting: "Hello, stranger", language: "english"},
        {greeting: "你好，陌生人", language: "chinese"},
        {greeting: "こんにちは、見知らぬ人", language: "japones"},
        {greeting: "Bonjour, inconnu", language: "french"},
        {greeting: "Salve, sconosciuto", language: "italian"},
        {greeting: "Olá, desconhecido", language: "portuguese"},
        {greeting: "안녕하세요, 낯선 분", language: "koreano"},
        {greeting: "مرحباً أيها الغريب", language: "arabic"}
    ];

    var id = 0;
    var interval = 1000;

    function showGreetings() {
        var greetingElement = document.getElementById("greetings");
        greetingElement.textContent = greetings[id].greeting;
        greetingElement.style.opacity = 1;
        setTimeout(function() {
            greetingElement.style.opacity = 0;
            id = (id + 1) % greetings.length;
            setTimeout(showGreetings, 700);
        }, interval);
    }

    showGreetings();
});
