// app.js — sin import/export (script global)
// Se carga ÚLTIMO en el HTML, cuando todos los otros scripts ya están disponibles

document.addEventListener('DOMContentLoaded', () => {
    console.log("Iniciando app...");
    State.init();
    Audio.init();
    UI.init();
    console.log("App lista.");
});
