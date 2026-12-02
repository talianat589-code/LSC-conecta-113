
export type PermisoFuenteLSC =
| "por-verificar"
| "permitido"
| "no-permitido";

export type TipoMaterialFuenteLSC =
| "video"
| "imagen"
| "animacion"
| "dataset"
| "documento"
| "otro";

export type RegistroFuenteLSC = {
nombreFuente: string;
referenciaEspecifica: string;
urlReferencia: string;
tipoMaterial: TipoMaterialFuenteLSC;
region: string;
licencia: string;
permisoUso: PermisoFuenteLSC;
evidenciaPermiso: string;
responsableRevision: string;
fechaRevision: string;
observaciones: string;
};

export type RegistrosFuenteLSC = Record<
string,
RegistroFuenteLSC
>;

const CLAVE_ALMACENAMIENTO =
"lsc-conecta-registros-fuentes-v1";

export function cargarRegistrosFuenteLSC(): RegistrosFuenteLSC {
try {
  const contenido = localStorage.getItem(
    CLAVE_ALMACENAMIENTO
  );

  if (!contenido) {
    return {};
  }

  const datos: unknown = JSON.parse(contenido);

  if (
    typeof datos !== "object" ||
    datos === null ||
    Array.isArray(datos)
  ) {
    return {};
  }

  return datos as RegistrosFuenteLSC;
} catch {
  return {};
}
}

export function guardarRegistrosFuenteLSC(
registros: RegistrosFuenteLSC
): boolean {
try {
  localStorage.setItem(
    CLAVE_ALMACENAMIENTO,
    JSON.stringify(registros)
  );

  return true;
} catch {
  return false;
}
}
