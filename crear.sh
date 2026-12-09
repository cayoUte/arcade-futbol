#!/bin/bash

# Directorio donde se crearán las páginas (ajusta a "apps/web/src/pages" si estás en la raíz del monorepo)
DIR="src/pages"

# Crear el directorio si no existe
mkdir -p "$DIR"

# Función auxiliar para crear los archivos con su esqueleto básico
create_page() {
  local filename="$1"
  local component_name="$2"
  local task_ref="$3"
  local description="$4"
  
  cat << EOF > "$DIR/$filename.tsx"
import React from 'react';

// Tarea: $task_ref - $description
export const $component_name = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">$component_name</h1>
      <p>Implementación de la tarea: $task_ref ($description)</p>
      {/* TODO: Implementar lógica y UI según el criterio de hecho del Kanban */}
    </div>
  );
};

export default $component_name;
EOF

  echo "✅ Creado: $DIR/$filename.tsx"
}

# Generación de archivos
create_page "Home" "Home" "H2-05" "Inicio, dificultad y nombre del equipo"
create_page "Login" "Login" "H1-07" "Inicio de sesión"
create_page "Register" "Register" "H1-07" "Registro de usuario"
create_page "Profile" "Profile" "H4-07" "Perfil con estadísticas"
create_page "History" "History" "H3-09" "Historial paginado"
create_page "MatchDetail" "MatchDetail" "H3-10" "Detalle del partido"
create_page "Match" "Match" "H1-08, H1-10" "Pantalla del partido (Phaser o PartidoSimulado)"
create_page "MatchResult" "MatchResult" "H2-06" "Pantalla de resultado post-partido"

echo "🎉 ¡Todos los archivos de páginas han sido creados exitosamente en $DIR!"