// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
    let amigos = [];

    function agregarAmigo() {
        let nombre = document.getElementById("amigo").value.trim();

        if (nombre === "") {
            alert("Por favor ingresa un nombre");
            return;
        }

        amigos.push(nombre);
        mostrarLista();
        document.getElementById("amigo").value = "";
    }

    function mostrarLista() {
        let lista = document.getElementById("listaAmigos");
        lista.innerHTML = "";

        amigos.forEach(function(amigo) {
            let li = document.createElement("li");
            li.textContent = amigo;
            lista.appendChild(li);
        });
    }

    function sortearAmigo() {
        if (amigos.length === 0) {
            alert("La lista está vacía, agrega nombres primero.");
            return;
        }

        let indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let amigoSecreto = amigos[indiceAleatorio];

        document.getElementById("resultado").textContent = 
            "🎉 El amigo secreto es: " + amigoSecreto + " 🎉";
    }



