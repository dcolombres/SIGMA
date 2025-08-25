# Sistema de Inventario de Proyectos y Recursos

Bienvenido al sistema de gestión de inventario. Esta aplicación full-stack está diseñada para catalogar y gestionar proyectos, personal y recursos asociados.

## Arquitectura

El sistema sigue una arquitectura cliente-servidor desacoplada:

-   **Backend:** Una API RESTful construida con **Node.js** y **Express.js**. Se encarga de toda la lógica de negocio y la comunicación con la base de datos.
-   **Frontend:** Una Single-Page Application (SPA) construida con **React.js**. Consume los datos de la API del backend y los presenta en una interfaz de usuario interactiva.
-   **Base de Datos:** **PostgreSQL**, una base de datos relacional de código abierto, robusta y escalable.

---

## Guía de Instalación y Puesta en Marcha

Sigue estos pasos para montar un entorno de desarrollo local completo.

### 1. Prerrequisitos

Asegúrate de tener el siguiente software instalado en tu máquina:

-   [**Node.js**](https://nodejs.org/) (que incluye **npm**, el gestor de paquetes de Node)
-   [**PostgreSQL**](https://www.postgresql.org/download/)

### 2. Configuración de la Base de Datos

Primero, necesitas crear la base de datos y su estructura.

1.  **Crear la Base de Datos:**
    Abre una terminal de `psql` y crea la base de datos principal (puedes usar `db_test_01` si lo prefieres).
    ```sql
    CREATE DATABASE inventario_db;
    ```

2.  **Crear las Tablas:**
    Conéctate a la base de datos recién creada y ejecuta el script del esquema para crear todas las tablas.
    ```sql
    \c inventario_db
    \i /ruta/completa/a/tu/proyecto/DDSinventario/schema_postgres.sql
    ```
    *Nota: Reemplaza `/ruta/completa/a/tu/proyecto/` con la ruta real en tu máquina.*

3.  **Poblar la Base de Datos (Opcional):**
    Si quieres cargar datos desde un archivo Excel, puedes usar el script de importación. Asegúrate de que tu usuario de base de datos (`dcolom` en nuestro caso) esté configurado en el script o como variable de entorno.
    ```bash
    # Navega a la raíz del proyecto
    cd /ruta/completa/a/tu/proyecto/DDSinventario/

    # Ejecuta la importación
    PG_DATABASE=inventario_db PG_USER=dcolom python3 import_to_postgres.py ./DB_Inventario.xlsx
    ```

### 3. Configuración del Backend

El servidor que provee los datos al frontend.

1.  **Navega al Directorio del Backend:**
    ```bash
    cd backend
    ```

2.  **Instala las Dependencias:**
    ```bash
    npm install
    ```

3.  **Configura las Variables de Entorno:**
    -   Crea una copia del archivo `.env.example` y renómbrala a `.env`.
    -   Abre el archivo `.env` y rellena los datos de tu base de datos (usuario, contraseña, etc.).

4.  **Inicia el Servidor Backend:**
    ```bash
    npm start
    ```

    Si todo va bien, verás un mensaje que dice `Servidor escuchando en el puerto 3001`. ¡No cierres esta terminal!

### 4. Configuración del Frontend

La interfaz de usuario que verás en el navegador.

1.  **Abre una nueva terminal.**

2.  **Navega al Directorio del Frontend:**
    ```bash
    cd frontend
    ```

3.  **Instala las Dependencias:**
    ```bash
    npm install
    ```

4.  **Inicia la Aplicación Frontend:**
    ```bash
    npm start
    ```

    Se abrirá automáticamente una nueva pestaña en tu navegador en `http://localhost:3000`.

### ¡Listo!

En este punto, deberías tener:
-   El servidor backend corriendo en el puerto 3001.
-   La aplicación de React corriendo en el puerto 3000.
-   La aplicación de React haciendo peticiones al backend para mostrar los datos de la base de datos.

Ya tienes todo el entorno de desarrollo montado y listo para empezar a trabajar en nuevas funcionalidades.
