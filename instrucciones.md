# Pasos para la Migración a PostgreSQL (Versión Modular)

Este documento describe los pasos para configurar y poblar la base de datos PostgreSQL para SIGMA (Sistema Integral de Gestión y Monitoreo de Activos) que es el sistema de inventario, utilizando el nuevo esquema modular.

## 1. Instalar Dependencias

Asegúrate de tener Python 3 instalado. Luego, instala las librerías necesarias usando pip:

```bash
pip install psycopg2-binary pandas openpyxl
```

## 2. Preparar la Base de Datos

Necesitas tener un servidor de PostgreSQL corriendo. Una vez que lo tengas, puedes crear la base de datos y todas las tablas del nuevo esquema.

```sql
-- 1. (Opcional) Crea la base de datos si aún no existe
CREATE DATABASE inventario2_db;

-- 2. Conéctate a tu nueva base de datos
\c inventario_db

-- 3. Ejecuta el script de esquema para crear TODAS las tablas
-- Este script contiene las 11 tablas del nuevo modelo de datos.
-- Asegúrate de usar la ruta absoluta correcta a tu archivo.
\i /Users/dcolom/DDSinventario/schema_postgres.sql
```

## 3. Configurar la Conexión a la Base de Datos

El script de importación (`import_to_postgres.py`) usa variables de entorno para configurar la conexión. Si no se definen, usará los siguientes valores por defecto:

-   **Host**: `localhost`
-   **Puerto**: `5432`
-   **Usuario**: `postgres`
-   **Contraseña**: `postgres`
-   **Base de datos**: `inventario2_db`


# definir el .env del backend
DB_USER=
DB_HOST=localhost
DB_DATABASE=inventario2_db
DB_PASSWORD=postgres
DB_PORT=5432
JWT_SECRET=your_jwt_secret

# definir el .env del frontend
REACT_APP_API_URL=http://localhost:3001


Si tu configuración de PostgreSQL es diferente, puedes configurar estas variables en tu terminal antes de ejecutar el script. Por ejemplo, en macOS o Linux:

```bash
export PG_USER=tu_usuario
export PG_PASSWORD=tu_contraseña_segura
export PG_HOST=la_direccion_de_tu_db
```

## 4. Ejecutar el Script de Importación

Una vez que la base de datos esté creada y las dependencias instaladas, puedes poblar todas las tablas ejecutando el script `import_to_postgres.py`. 

El script ahora lee **todas las solapas** del archivo `DB_Inventario.xlsx` y distribuye los datos en las tablas correspondientes de la base de datos relacional.

Desde la raíz de tu proyecto (`/Users/dcolom/DDSinventario`), ejecuta:

```bash
python3 import_to_postgres.py /Users/dcolom/DDSinventario/DB_Inventario.xlsx
```

El script se encargará de todo el proceso. Si lo ejecutas de nuevo en el futuro, actualizará los registros existentes en lugar de crear duplicados.






postgres2024!

path: C:/Program Files/PostgreSQL/16/data/pg_hba.conf