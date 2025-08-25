# Changelog

## 0.0.3 - "Data Import and Bug Fixing"

- **Data Import:** Successfully imported and cleaned data from the `AT_PMO.xlsx` Excel file into the `inventario2_db` PostgreSQL database.
- **Backend:**
    - Added a placeholder for authentication middleware to improve security.
    - Standardized error handling to return consistent JSON responses.
    - Removed a duplicate `DELETE /api/infraestructura/:id` endpoint.
    - Added comments to the code to indicate where input validation and a more robust age calculation should be implemented.
- **Frontend:**
    - Improved the `useDataFetcher` custom hook by adding a loading state, providing more specific error messages, and optimizing the delete functionality.
    - Corrected the API endpoint for fetching single resources to follow RESTful conventions.
- **NPM Scripts:**
    - Configured the `npm start` command to run the database connection test before starting the backend and frontend concurrently.

## 0.0.2 - "Modernization"

- Removed header for a cleaner look.
- Moved "Admin" link to the sidebar.
- Updated typography to Montserrat and Lato.
- Added changelog link to the footer.

## 0.0.1 - "develop version agosto 2025"

- Initial development version.