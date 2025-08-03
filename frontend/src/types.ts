export type Producto = {
  id: number;
  nombre: string;
  descripcion?: string;
  detalle?: string;
  precio: number;
  habilitado?: boolean;
};

export type VentaResumida = {
  id: number;
  hora: string;
  tipo: string;
  metodoPago: string;
  total: number;
  vendedor: string;
  productos: {
    nombre: string;
    precio: number;
  }[];
  comentario: string; // Add this line
  montoRecibido?: number; // Add this property
  vuelto?: number;
};
