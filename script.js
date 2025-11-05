function thinking(){
    var output = document.getElementById('output');
    var text = document.getElementById('textInput').value;

    var isNumber = /[0-9+\-.,]/.test(text);

    if (text === '' || isNumber) {
        output.innerHTML = 'Para que eu possa contar as palavras, eu preciso de uma frase 😔';
    } else {
        var arr = text.trim().split(/\s+/);

        if (arr.length === 1) {
            output.innerHTML = 'Contei, e na frase há: ' + arr.length + ' palavra.';
        } else {
            output.innerHTML = 'Contei, e na frase há: ' + arr.length + ' palavras.';
        }
    }
}

document.getElementById('textInput').addEventListener('keydown', function(event)
    {
        if(event.key === 'Enter'){
            thinking();
        }
    }
);