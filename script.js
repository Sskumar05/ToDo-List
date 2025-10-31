var add1ol = document.getElementById("add-ol")

        function add() {
            var addli = document.createElement("li")
            addli.innerHTML = input.value + "<span onclick='delte(event)'>x</span>"
            add1ol.append(addli)
        }

        function delte() {
            event.target.parentElement.remove()

        }