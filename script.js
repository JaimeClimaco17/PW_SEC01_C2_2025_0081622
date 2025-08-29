function toggleColumnas() {
      const contenido = document.getElementById("contenido-libro");
      if (contenido.classList.contains("multicolumna")) {
        contenido.classList.remove("multicolumna");
      } else {
        contenido.classList.add("multicolumna");
      }
    }

    function cambiarTitulo() {
      document.getElementById("titulo-principal").innerText = "Curso Super Mega Avanzado en HTML y CSS";
    }

    function cambiarSubtitulo() {
      const subtitulo = document.getElementById("subtitulo-descripcion");
      subtitulo.style.color = (subtitulo.style.color === "red") ? "#2980b9" : "red";

      const parrafo = subtitulo.nextElementSibling;
      parrafo.style.fontFamily = (parrafo.style.fontFamily === "cursive") ? "inherit" : "cursive";
    }


    function cambiarImagen() {
      const img = document.getElementById("portadaLibro");
      if (img.src.includes("placeholder")) {
        img.src = "./img/descarga.jpg";
      } else {
        img.src = "./img/portada2.jpg";
      }
    }