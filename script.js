// API KEY
const API_KEY = '470f5b832548401497d937dfe727a793'; 

const btnSearch = document.getElementById('btnSearch'); 
const newsContent = document.getElementById('newsContent'); 

// funcion para obtener noticias ---
const obtenerNoticias = async () => {

    const query = document.getElementById('inputQuery').value;
    const from = document.getElementById('inputFrom').value;
    const to = document.getElementById('inputTo').value;

    // validar que haya texto
    if (!query) {
        alert("Escribe algo para buscar.");
        return;
    }

    // url dinamica
    let url = `https://newsapi.org/v2/everything?q=${query}&sortBy=popularity&apiKey=${API_KEY}`;
    
    // pegar fechas
    if (from) url += `&from=${from}`;
    if (to) url += `&to=${to}`;

    try {
        // limpiar contenedor
        newsContent.innerHTML = "<p>Buscando noticias...</p>";

        // peticion a api
        const res = await fetch(url);
        const data = await res.json(); // respuesta a json

        newsContent.innerHTML = "";

        if (data.articles && data.articles.length > 0) {
            
            // recorrer cada noticia
            data.articles.forEach(noticia => {
                
                const columna = document.createElement('div');
                columna.className = 'col-md-6 mb-4';

                const imagen = noticia.urlToImage ? noticia.urlToImage : 'https://via.placeholder.com/300x150?text=Sin+Imagen';

                columna.innerHTML = `
                    <div class="card h-100 shadow-sm">
                        <img src="${imagen}" class="card-img-top" style="height: 200px; object-fit: cover;">
                        <div class="card-body">
                            <h5 class="card-title">${noticia.title}</h5>
                            <p class="text-muted small">${noticia.source.name} | ${noticia.publishedAt.slice(0, 10)}</p>
                            <p class="card-text">${noticia.description || 'No hay descripción.'}</p>
                            <a href="${noticia.url}" target="_blank" class="btn btn-primary btn-sm">Ver más</a>
                        </div>
                    </div>
                `;

                newsContent.appendChild(columna);
            });

        } else {
            newsContent.innerHTML = "<div class='alert alert-warning'>No se encontraron noticias. Intenta con otra palabra.</div>";
        }

    } catch (error) {
        console.error("Hubo un error:", error);
        newsContent.innerHTML = "<div class='alert alert-danger'>Error al conectar con la API.</div>";
    }
};

btnSearch.addEventListener('click', obtenerNoticias);