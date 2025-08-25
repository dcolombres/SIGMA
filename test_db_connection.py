import os
import psycopg2
import sys

DB_HOST = os.getenv("PG_HOST", "localhost")
DB_NAME = os.getenv("PG_DATABASE", "inventario2_db")
DB_USER = os.getenv("PG_USER", "postgres")
DB_PASSWORD = os.getenv("PG_PASSWORD", "postgres")
DB_PORT = os.getenv("PG_PORT", "5432")

try:
    conn = psycopg2.connect(
        host=DB_HOST,
        database=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        port=DB_PORT
    )
    cur = conn.cursor()
    cur.execute("SELECT 1")
    print("Conexión exitosa a la base de datos.")
    cur.close()
    conn.close()
except Exception as e:
    print(f"Error al conectar a la base de datos: {e}")
    sys.exit(1)