import pandas as pd
import numpy as np
import psycopg2
from psycopg2 import sql
import os
import sys
import re

# --- CONFIGURACIÓN DE CONEXIÓN ---
def get_db_connection():
    try:
        conn = psycopg2.connect(
            dbname=os.getenv("PG_DATABASE", "inventario2_db"),
            user=os.getenv("PG_USER", "postgres"),
            password=os.getenv("PG_PASSWORD", "postgres"),
            host=os.getenv("PG_HOST", "localhost"),
            port=os.getenv("PG_PORT", "5432"),
            client_encoding='UTF8'
        )
        return conn
    except psycopg2.OperationalError as e:
        print(f"Error al conectar a la base de datos: {e}")
        sys.exit(1)

# --- LÓGICA DE MAPEADO Y LIMPIEZA DE DATOS ---
def clean_col_name(col_name):
    if not isinstance(col_name, str):
        return str(col_name)
    s = col_name.strip().lower()
    s = re.sub(r'[\s/\\()\?.-]+', '_', s)
    s = s.rstrip('_')
    return s

def parse_pdds_id(pdds_id):
    if isinstance(pdds_id, str):
        match = re.search(r'(\d+)$', pdds_id)
        if match:
            return int(match.group(1))
    try:
        return int(pdds_id)
    except (ValueError, TypeError):
        return None

def sanitize_boolean(value):
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        val_upper = value.strip().upper()
        if val_upper in ('SI', 'TRUE', 'T', '1', 'YES', 'VERDADERO'):
            return True
        if val_upper in ('NO', 'FALSE', 'F', '0'):
            return False
    return None

def parse_integer(value):
    if value is None or pd.isna(value):
        return None
    if isinstance(value, (int, float)):
        return int(value)
    if isinstance(value, str):
        # Remove non-numeric characters
        cleaned_value = re.sub(r'[^\d]', '', value)
        if cleaned_value:
            try:
                return int(cleaned_value)
            except (ValueError, TypeError):
                return None
    return None


def truncate_string(value, max_length):
    if isinstance(value, str) and len(value) > max_length:
        return value[:max_length]
    return value

def clean_and_map_dataframe_columns(df):
    df.columns = [clean_col_name(col) for col in df.columns]
    COLUMN_MAPPING = {
        'id_proyecto': 'proyecto_id',
        'recursos_asignados': 'cantidad_recursos_asignados',
        'dependencia_que_lo_usa': 'dependencia_uso',
        'uso_interno_minisetrio': 'uso_interno_ministerio',
        'afip_clave': 'integraciones_afip_clave',
        'afip_otra': 'integraciones_afip_otra',
        'renaper': 'integraciones_renaper',
        'tad': 'integraciones_tad',
        'gde': 'integraciones_gde',
        'mi_argentina': 'integraciones_mi_argentina',
        'mectra': 'integraciones_mectra',
        'mepre': 'integraciones_mepre',
        'registro_pyme': 'integraciones_registro_pyme',
        'lufe': 'integraciones_lufe',
        'otra_detallar': 'integraciones_otra',
        'lenguaje_ppal_fronend': 'lenguaje_principal_frontend',
        'ide_compliadores': 'ide_compiladores',
        'lenguaje_pricipal_bckend': 'lenguaje_principal_bckend',
        'nombre_comercial': 'base_datos_nombre_comercial',
        'version_de_bd': 'version_bd',
        'modo_licencia': 'modo_licencia_bd',
        'tipo_licencia': 'tipo_licencia_bd',
        'herramienta_de_desarrollo_bd': 'herramienta_desarrollo_bd',
        'tamano': 'tamano_actual',
        'max_permitido': 'tamano_max_permitido',
        'sist_operativo': 'servidor_ejecucion_so',
        'version_del_so': 'version_so',
        'arq_de_hardware': 'arq_hardware',
        'ubicacion_del_servidor': 'ubicacion_servidor',
        'nombre_comercial_del_srv': 'nombre_comercial_srv',
        'version_del_srv': 'version_srv',
        'hosting_en_data_center_srv': 'hosting_srv',
        'ubicacion_del_srv': 'ubicacion_srv',
        'entorno_del_cliente': 'entorno_cliente_so_soportadas',
        'navegadores_y_versiones': 'navegadores_versiones',
        'modelo_de_seguridad': 'modelo_seguridad',
        'posee_entorno_de_test': 'posee_entorno_test',
        'ubicacion_de_doc_para_deploy': 'ubicacion_doc_deploy',
        'mantenimiento_y_soporte': 'mantenimiento_soporte'
    }
    df.rename(columns=COLUMN_MAPPING, inplace=True)
    if 'id' in df.columns:
        df.rename(columns={'id': 'proyecto_id'}, inplace=True)
    return df

# --- FUNCIONES DE IMPORTACIÓN ---
def import_proyectos(conn, cur, df):
    print("Importando Proyectos...")
    proyecto_spec = {
        'id': None, 'titulo_proyecto': 255, 'proyecto_activo': None, 'storyline': None,
        'origen_dependencia': 255, 'subsecretaria_direccion': 255, 'categoria': 255, 'subcategoria': 255,
        'tier': 50, 'cantidad_recursos_asignados': None, 'recursos': None, 'urls': None, 'captura': 255,
        'caratula': 255, 'ticketera_interna': None, 'ticketera_externa': None
    }
    df_proyectos = df[[col for col in df.columns if col in proyecto_spec.keys() or col == 'proyecto_id']]

    for index, row in df_proyectos.iterrows():
        row_dict = row.to_dict()
        alphanumeric_id = row_dict.get('proyecto_id')
        numeric_id = parse_pdds_id(alphanumeric_id)
        if not numeric_id:
            print(f"  [Advertencia] Se omite fila {index+2} de Proyectos por ID no válido: {alphanumeric_id}")
            continue

        row_dict['id'] = numeric_id
        row_dict['proyecto_activo'] = sanitize_boolean(row_dict.get('proyecto_activo'))
        row_dict['cantidad_recursos_asignados'] = parse_integer(row_dict.get('cantidad_recursos_asignados'))


        for col, length in proyecto_spec.items():
            if length and col in row_dict:
                row_dict[col] = truncate_string(row_dict[col], length)

        cols_to_insert = [col for col in proyecto_spec.keys() if col in row_dict]
        update_cols = [c for c in cols_to_insert if c != 'id']

        insert_sql = sql.SQL("INSERT INTO proyectos ({}) VALUES ({}) ON CONFLICT (id) DO UPDATE SET {}").format(
            sql.SQL(', ').join(map(sql.Identifier, cols_to_insert)),
            sql.SQL(', ').join(sql.Placeholder() * len(cols_to_insert)),
            sql.SQL(', ').join(sql.SQL("{} = EXCLUDED.{}").format(sql.Identifier(c), sql.Identifier(c)) for c in update_cols)
        )

        final_values = [row_dict.get(col) for col in cols_to_insert]
        try:
            cur.execute(insert_sql, tuple(final_values))
        except Exception as e:
            print(f"  [Error] Fila {index+2} de Proyectos (ID: {alphanumeric_id}): {e}")
            conn.rollback()
    conn.commit()


def def_import_generic(conn, cur, df, table_name, columns, boolean_columns=[], integer_columns=[], column_lengths={}):
    print(f"Revisando datos para tabla: {table_name}...")
    existing_cols = [col for col in columns if col in df.columns]

    if 'proyecto_id' not in existing_cols or len(existing_cols) <= 1:
        return

    print(f"  -> [IMPORTANDO] Se encontraron columnas para '{table_name}': {existing_cols}")
    df_filtered = df[existing_cols].dropna(subset=['proyecto_id'])

    for index, row in df_filtered.iterrows():
        row_dict = row.to_dict()
        alphanumeric_id = row_dict.get('proyecto_id')
        numeric_id = parse_pdds_id(alphanumeric_id)
        if not numeric_id:
            continue

        row_dict['proyecto_id'] = numeric_id
        for b_col in boolean_columns:
            if b_col in row_dict:
                row_dict[b_col] = sanitize_boolean(row_dict[b_col])

        for i_col in integer_columns:
            if i_col in row_dict:
                row_dict[i_col] = parse_integer(row_dict.get(i_col))

        for col, length in column_lengths.items():
            if col in row_dict:
                row_dict[col] = truncate_string(row_dict[col], length)


        update_cols = [c for c in existing_cols if c != 'proyecto_id']
        if not update_cols:
            continue

        sql_query = sql.SQL("INSERT INTO {} ({}) VALUES ({}) ON CONFLICT (proyecto_id) DO UPDATE SET {}").format(
            sql.Identifier(table_name),
            sql.SQL(', ').join(map(sql.Identifier, existing_cols)),
            sql.SQL(', ').join(sql.Placeholder() * len(existing_cols)),
            sql.SQL(', ').join(sql.SQL("{} = EXCLUDED.{}").format(sql.Identifier(c), sql.Identifier(c)) for c in update_cols)
        )

        values = [row_dict.get(col) for col in existing_cols]
        try:
            cur.execute(sql_query, values)
        except Exception as e:
            print(f"  [Error] Fila {index+2} de {table_name} (ID: {alphanumeric_id}): {e}")
            conn.rollback()
    conn.commit()

def import_staff(conn, cur, df):
    print("Importando Staff...")
    staff_columns = [
        'nombre_completo', 'contrato', 'rol', 'nombres', 'apellidos', 'activo',
        'comentario', 'modalidad', 'experiencia', 'origen', 'email', 'skills',
        'desempeno_ley_dto', 'hhee', 'ur', 'coordinacion', 'presencialidad',
        'cumpleanos', 'edad'
    ]
    for index, row in df.iterrows():
        row_dict = row.to_dict()
        email = row_dict.get('e_mail')
        if not email or pd.isna(email):
            continue

        row_dict['activo'] = sanitize_boolean(row_dict.get('activo'))
        row_dict['edad'] = parse_integer(row_dict.get('edad'))
        row_dict['email'] = email
        row_dict['nombre_completo'] = row_dict.get('nombre_y_apellido')
        row_dict['nombres'] = row_dict.get('nombre_s')
        row_dict['apellidos'] = row_dict.get('apellido_s')


        update_cols = [c for c in staff_columns if c != 'email']

        insert_sql = sql.SQL("INSERT INTO staff ({}) VALUES ({}) ON CONFLICT (email) DO UPDATE SET {}").format(
            sql.SQL(', ').join(map(sql.Identifier, staff_columns)),
            sql.SQL(', ').join(sql.Placeholder() * len(staff_columns)),
            sql.SQL(', ').join(sql.SQL("{} = EXCLUDED.{}").format(sql.Identifier(c), sql.Identifier(c)) for c in update_cols)
        )

        values = [row_dict.get(col) for col in staff_columns]

        try:
            cur.execute(insert_sql, tuple(values))
        except Exception as e:
            print(f"  [Error] Fila {index+2} de Staff (Email: {email}): {e}")
            conn.rollback()
    conn.commit()


def import_staff_proyectos(conn, cur, df_staff):
    print("Importando relaciones Staff-Proyectos...")
    try:
        cur.execute("SELECT id, lower(trim(titulo_proyecto)) FROM proyectos")
        proyecto_map = {title: id for id, title in cur.fetchall() if title}
        cur.execute("SELECT id, lower(trim(email)) FROM staff")
        staff_map = {email: id for id, email in cur.fetchall() if email}
    except Exception as e:
        print(f"  [Error] No se pudo crear el mapa de relaciones: {e}")
        return

    for index, row in df_staff.iterrows():
        staff_email = row.get('e_mail')
        proyectos_str = row.get('proyectos')
        if not staff_email or not proyectos_str or pd.isna(staff_email) or pd.isna(proyectos_str):
            continue

        staff_email_clean = staff_email.strip().lower()
        if staff_email_clean not in staff_map:
            continue

        staff_id = staff_map[staff_email_clean]
        proyecto_titles = [p.strip() for p in str(proyectos_str).split(',')]

        for title in proyecto_titles:
            title_clean = title.lower()
            if title_clean in proyecto_map:
                proyecto_id = proyecto_map[title_clean]
                try:
                    cur.execute("INSERT INTO staff_proyectos (staff_id, proyecto_id) VALUES (%s, %s) ON CONFLICT DO NOTHING;", (staff_id, proyecto_id))
                except Exception as e:
                    print(f"  [Error] Insertando relación Staff ID {staff_id} - Proyecto ID {proyecto_id}: {e}")
                    conn.rollback()
            else:
                if title: 
                    print(f"  [Advertencia] Proyecto con título '{title}' no encontrado para el staff '{staff_email}'.")
    conn.commit()

# --- FUNCIÓN PRINCIPAL ---
def main(xls_path):
    conn = get_db_connection()
    cur = conn.cursor()

    print(f"Leyendo el archivo Excel: {xls_path}")
    try:
        xls = pd.ExcelFile(xls_path)
        sheet_names_cleaned = {name.strip().upper(): name for name in xls.sheet_names}

        if 'PROYECTOS' in sheet_names_cleaned:
            proyecto_df = clean_and_map_dataframe_columns(pd.read_excel(xls, sheet_names_cleaned['PROYECTOS'], header=0))
            print("Solapa 'Proyectos' encontrada y procesada.")
        else:
            print("Error: No se pudo encontrar la solapa 'Proyectos'.")
            sys.exit(1)

        if 'STAFF' in sheet_names_cleaned:
            staff_df = clean_and_map_dataframe_columns(pd.read_excel(xls, sheet_names_cleaned['STAFF'], header=0))
            print("Solapa 'STAFF' encontrada y procesada.")
        else:
            staff_df = None
            print("Advertencia: No se encontró la solapa 'STAFF'.")

    except FileNotFoundError:
        print(f"Error: No se pudo encontrar el archivo {xls_path}")
        sys.exit(1)
    except Exception as e:
        print(f"Error al leer el archivo Excel: {e}")
        sys.exit(1)

    import_proyectos(conn, cur, proyecto_df)
    conn.commit()

    detail_tables = {
        'clientes': {
            'cols': ['proyecto_id', 'cliente', 'mail_cliente', 'cel_cliente', 'observacion_general', 'nombre_publico', 'nombre_interno', 'tipo', 'fecha_inicio_desarrollo', 'estado', 'dependencia_uso', 'uso_interno_ministerio', 'uso_interno_equipo_desarrollo', 'integraciones_afip_clave', 'integraciones_afip_otra', 'integraciones_renaper', 'integraciones_tad', 'integraciones_gde', 'integraciones_mi_argentina', 'integraciones_mectra', 'integraciones_mepre', 'integraciones_registro_pyme', 'integraciones_lufe', 'integraciones_otra'],
            'bools': ['uso_interno_ministerio', 'uso_interno_equipo_desarrollo', 'integraciones_afip_clave', 'integraciones_afip_otra', 'integraciones_renaper', 'integraciones_tad', 'integraciones_gde', 'integraciones_mi_argentina', 'integraciones_mectra', 'integraciones_mepre', 'integraciones_registro_pyme', 'integraciones_lufe'],
            'lengths': {'cliente': 255, 'mail_cliente': 255, 'cel_cliente': 50, 'observacion_general': 255, 'nombre_publico': 255, 'nombre_interno': 255, 'tipo': 100, 'estado': 100, 'dependencia_uso': 255}
        },
        'tecnologias': {
            'cols': ['proyecto_id', 'lenguaje_desarrollo', 'base_datos', 'control_versiones', 'tamano_bd', 'alojamiento_infra', 'label', 'mantenimiento_soporte', 'status_pmo', 'status_salud', 'changelog', 'ano_inicio_sistema', 'usuarios_internos', 'usuarios_externos'],
            'integers': ['ano_inicio_sistema', 'usuarios_internos', 'usuarios_externos'],
            'lengths': {'lenguaje_desarrollo': 255, 'base_datos': 255, 'control_versiones': 100, 'tamano_bd': 50, 'alojamiento_infra': 100, 'label': 255, 'mantenimiento_soporte': 255, 'status_pmo': 100, 'status_salud': 100, 'changelog': 255}
        },
        'backend_details': {
            'cols': ['proyecto_id', 'lenguaje_principal_bckend', 'version_utilizada', 'lenguaje_secundario', 'framework_bckend', 'otras_librerias'],
            'lengths': {'lenguaje_principal_bckend': 100, 'version_utilizada': 50, 'lenguaje_secundario': 100, 'framework_bckend': 100, 'otras_librerias': 255}
        },
        'frontend_details': {
            'cols': ['proyecto_id', 'lenguaje_principal_frontend', 'framework_frontend', 'otras_librerias_requeridas', 'herramientas_desarrollo', 'ide_compiladores', 'version_ide_comp', 'modo_licenciamiento'],
            'lengths': {'lenguaje_principal_frontend': 100, 'framework_frontend': 100, 'otras_librerias_requeridas': 255, 'herramientas_desarrollo': 255, 'ide_compiladores': 100, 'version_ide_comp': 50, 'modo_licenciamiento': 100}
        },
        'database_details': {
            'cols': ['proyecto_id', 'base_datos', 'control_versiones', 'tamano_bd', 'alojamiento_infra', 'label', 'usuarios_internos', 'usuarios_externos'],
            'integers': ['usuarios_internos', 'usuarios_externos'],
            'lengths': {'base_datos': 255, 'control_versiones': 100, 'tamano_bd': 50, 'alojamiento_infra': 100, 'label': 255}
        },
        'licencias': {
            'cols': ['proyecto_id', 'herramientas_desarrollo', 'ide_compiladores', 'version_ide_comp', 'modo_licenciamiento_ide', 'base_datos_nombre_comercial', 'version_bd', 'modo_licencia_bd', 'tipo_licencia_bd', 'herramienta_desarrollo_bd', 'tamano_actual', 'tamano_max_permitido', 'servidor_que_aloja', 'mantenimiento', 'backup_periodico', 'depuracion_automatica', 'responsable_mantenimiento', 'contiene_store_procedure', 'servidor_ejecucion_so', 'version_so'],
            'bools': ['backup_periodico', 'depuracion_automatica', 'contiene_store_procedure'],
            'lengths': {'herramientas_desarrollo': 255, 'ide_compiladores': 100, 'version_ide_comp': 50, 'modo_licenciamiento_ide': 100, 'base_datos_nombre_comercial': 100, 'version_bd': 50, 'modo_licencia_bd': 100, 'tipo_licencia_bd': 100, 'herramienta_desarrollo_bd': 100, 'tamano_actual': 50, 'tamano_max_permitido': 50, 'servidor_que_aloja': 100, 'mantenimiento': 255, 'responsable_mantenimiento': 100, 'servidor_ejecucion_so': 100, 'version_so': 50}
        },
        'infraestructura': {
            'cols': ['proyecto_id', 'arq_hardware', 'hosting_en_data_center', 'virtualizado', 'ubicacion_servidor', 'servidor_web', 'nombre_comercial_srv', 'version_srv', 'hosting_srv', 'virtualizado_srv', 'ubicacion_srv', 'escalado_srv', 'entorno_cliente_so_soportadas', 'navegadores_versiones', 'req_instalar_paq_adicionales', 'paquetes_adicionales_necesarios', 'modelo_seguridad', 'posee_entorno_test', 'test_automatico', 'ubicacion_doc_deploy'],
            'bools': ['hosting_en_data_center', 'virtualizado', 'hosting_srv', 'virtualizado_srv', 'req_instalar_paq_adicionales', 'posee_entorno_test', 'test_automatico'],
            'lengths': {'arq_hardware': 100, 'ubicacion_servidor': 255, 'servidor_web': 100, 'nombre_comercial_srv': 100, 'version_srv': 50, 'hosting_srv': 100, 'ubicacion_srv': 255, 'escalado_srv': 100, 'entorno_cliente_so_soportadas': 255, 'navegadores_versiones': 255, 'paquetes_adicionales_necesarios': 255, 'modelo_seguridad': 255, 'ubicacion_doc_deploy': 255}
        }
    }

    for table_name, config in detail_tables.items():
        def_import_generic(conn, cur, proyecto_df, table_name, config.get('cols', []), config.get('bools', []), config.get('integers', []), config.get('lengths', {}))

    if staff_df is not None:
        import_staff(conn, cur, staff_df)
        conn.commit()
        import_staff_proyectos(conn, cur, staff_df)
    else:
        print("Advertencia: No se importaron datos de Staff o relaciones.")

    cur.close()
    conn.close()
    print("\nImportación de datos finalizada.")

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Uso: python import_to_postgres.py <ruta_al_archivo_excel>")
        sys.exit(1)
    main(sys.argv[1])
