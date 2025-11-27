<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pokedéx</title>
</head>
<body>

    <header>
        <h1>Pokédex</h1>
        <p>Explora información acerca de los Pokemons: Tipos, Habilidades, Movimientos.</p>
       
    </header>

    <div class="container">
        <h2>Explora por categorías</h2>

        <div class="cards">
            <a class="card" href="/pokemon">
                <h3>Pokémon</h3>
                <p>Conocé la informacion de cada pokemon</p>
            </a>

            <a class="card" href="/movimientos">
                <h3>Movimientos</h3>
                <p>Encontrá la informacion de ese movimiento y mirá todo en detalle</p>
            </a>

            <a class="card" href="/equipos">
                <h3>Equipos</h3>
                <p>Modo competitivo: Arma un equipo Pokemon</p>
            </a>
        </div>
    </div>

 <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap');

        body {
            margin: 0;
            font-family: 'Poppins', sans-serif;
            color: #black;
        }

        header {
            text-align: center;
            padding: 60px 20px;
        }

        h1 {
            font-size: 3.2rem;
            letter-spacing: 2px;
            margin-bottom: 10px;
        }

        p {
            font-size: 1.2rem;
            opacity: 0.9;
        }

        .search-box {
            margin: 40px auto;
            max-width: 400px;
            display: flex;
            justify-content: center;
        }

        .search-box input {
            width: 100%;
            padding: 15px;
            border-radius: 30px;
            border: none;
            font-size: 1rem;
            outline: none;
        }

        .btn {
            background: #fff;
            color: #ff2e2e;
            padding: 12px 25px;
            margin-left: 10px;
            border-radius: 30px;
            border: none;
            cursor: pointer;
            font-weight: 600;
            transition: 0.2s;
        }

        .btn:hover {
            background: #ffe3e3;
        }

        .container {
            text-align: center;
            padding: 40px 20px;
        }

        .cards {
            margin-top: 40px;
            display: flex;
            justify-content: center;
            gap: 25px;
            flex-wrap: wrap;
        }
        .cards a {
            text-decoration: none;
            color: inherit;
        }
        .card {
            background: #0077b6;
            backdrop-filter: blur(6px);
            padding: 25px;
            border-radius: 20px;
            width: 250px;
            transition: transform 0.2s ease, background 0.2s ease;
        }

        .card:hover {
            transform: translateY(-6px);
            background: #023e8a;
        }

        footer {
            text-align: center;
            margin-top: 50px;
            padding: 20px;
            opacity: 0.7;
            font-size: 0.9rem;
        }
    </style>
</body>

</html>
