async function cargarComponente(id, archivo) {
    try {
        const respuesta = await fetch(`componentes/${archivo}`);
        if (!respuesta.ok) {
            throw new Error(`Error al cargar ${archivo}: ${respuesta.status}`);
        }
        const html = await respuesta.text();
        document.getElementById(id).innerHTML = html;
    } catch (error) {
        console.error(error);
        document.getElementById(id).innerHTML = `<p>Error cargando ${archivo}</p>`;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await cargarComponente('header-container', 'header.html');
    await cargarComponente('main-container', 'main.html');
    await cargarComponente('footer-container', 'footer.html');
});