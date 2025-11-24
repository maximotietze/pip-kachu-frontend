<nav>
    <img src="/testimg.png" alt="Logo" width="200" height="50">
    <div class="nav-buttons">
        <a href="/">Inicio</a>
        <a href="/pokemon">Pokemon</a>
        <a href="/movimientos">Movimiento</a>
        <a href="/equipos">Equipos</a>
    </div>
</nav>

<style>
    nav {
        display: flex;
        align-items: center;
        padding: 1.5rem 2rem;
        background-color:#e7e7e7;
        border-bottom: 2px solid #e7e7e7;
    }

    nav img {
        position: absolute; 
        left: 2rem; 
    }

    .nav-buttons {
        display: flex;
        justify-content: center;
        gap: 3rem;
        flex: 1; 
    }
</style>