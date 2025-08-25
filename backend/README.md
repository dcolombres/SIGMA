# Backend del Sistema de Inventario

Este directorio contiene el servidor de backend, construido con Node.js y Express.js.

## Responsabilidades

-   Proveer una API REST para que el frontend pueda interactuar con la base de datos.
-   Manejar la lógica de negocio y la conexión a la base de datos PostgreSQL.

## Primeros Pasos

1.  **Instalar Dependencias:**
    Desde la carpeta `backend`, ejecuta:
    ```bash
    npm install
    ```

2.  **Configurar Variables de Entorno:**
    -   Crea una copia del archivo `.env.example` y renómbrala a `.env`.
    -   Abre el archivo `.env` y asegúrate de que las variables de conexión a tu base de datos (`PG_HOST`, `PG_USER`, `PG_PASSWORD`, `PG_DATABASE`) sean correctas.

3.  **Iniciar el Servidor:**
    Para iniciar el servidor en modo de desarrollo, ejecuta:
    ```bash
    npm start
    ```
    El servidor se iniciará en el puerto especificado en tu archivo `.env` (por defecto, `3001`).
