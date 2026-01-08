import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoProductoService } from './tipo-producto.service';
import { ProductoService } from './producto.service';

interface TipoProducto {
  id: number;
  tipo: string;
}

interface Producto {
  id: number;
  idTipo: number;
  descripcion: string;
  valor: number;
  costo: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  tiposProducto: TipoProducto[] = [];
  nuevoTipo: string = '';
  editandoTipo: TipoProducto | null = null;
  productos: Producto[] = [];
  nuevoProducto: Producto = { id: 0, idTipo: 0, descripcion: '', valor: 0, costo: 0 };
  editandoProducto: Producto | null = null;
  tabActiva: string = 'tipos';

  constructor(private tipoProductoService: TipoProductoService, private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarTiposProducto();
    this.cargarProductos();
  }

  cargarTiposProducto(): void {
    this.tipoProductoService.listar().subscribe({
      next: (resp) => {
        console.log('Respuesta TiposProducto:', resp);
        this.tiposProducto = this.parsearTiposProducto(resp);
      },
      error: (err) => console.error('Error cargando tipos:', err)
    });
  }

  parsearTiposProducto(xml: string): TipoProducto[] {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'text/xml');
    const tipos: TipoProducto[] = [];

    let items = doc.querySelectorAll('TipoProducto');
    if (items.length === 0) {
      const nsItems = doc.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models', 'TipoProducto');
      Array.from(nsItems).forEach((item: Element) => {
        const id = item.querySelector('Id')?.textContent || item.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models', 'Id')[0]?.textContent;
        const tipo = item.querySelector('Tipo')?.textContent || item.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models', 'Tipo')[0]?.textContent;
        tipos.push({
          id: parseInt(id || '0'),
          tipo: tipo || ''
        });
      });
    } else {
      items.forEach((item: Element) => {
        const id = item.querySelector('Id')?.textContent;
        const tipo = item.querySelector('Tipo')?.textContent;
        tipos.push({
          id: parseInt(id || '0'),
          tipo: tipo || ''
        });
      });
    }
    console.log('Tipos parseados:', tipos);
    return tipos;
  }

  agregarTipoProducto(): void {
    if (this.nuevoTipo.trim()) {
      this.tipoProductoService.insertar(this.nuevoTipo).subscribe({
        next: (resp) => {
          console.log('Tipo insertado:', resp);
          this.nuevoTipo = '';
          this.cargarTiposProducto();
        },
        error: (err) => console.error('Error insertando tipo:', err)
      });
    }
  }

  editarTipo(tipo: TipoProducto): void {
    this.editandoTipo = { ...tipo };
  }

  guardarEdicionTipo(): void {
    if (this.editandoTipo) {
      this.tipoProductoService.actualizar(this.editandoTipo.id, this.editandoTipo.tipo).subscribe({
        next: () => {
          this.editandoTipo = null;
          this.cargarTiposProducto();
        },
        error: (err) => console.error('Error actualizando tipo:', err)
      });
    }
  }

  cancelarEdicionTipo(): void {
    this.editandoTipo = null;
  }

  eliminarTipo(id: number): void {
    if (confirm('Eliminar este tipo de producto?')) {
      this.tipoProductoService.eliminar(id).subscribe({
        next: () => this.cargarTiposProducto(),
        error: (err) => console.error('Error eliminando tipo:', err)
      });
    }
  }

  cargarProductos(): void {
    this.productoService.listar().subscribe({
      next: (resp) => {
        console.log('Respuesta Productos:', resp);
        this.productos = this.parsearProductos(resp);
      },
      error: (err) => console.error('Error cargando productos:', err)
    });
  }

  parsearProductos(xml: string): Producto[] {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'text/xml');
    const productos: Producto[] = [];

    let items = doc.querySelectorAll('Producto');
    if (items.length === 0) {
      const nsItems = doc.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models', 'Producto');
      Array.from(nsItems).forEach((item: Element) => {
        const getId = (name: string) => item.querySelector(name)?.textContent || item.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models', name)[0]?.textContent;
        productos.push({
          id: parseInt(getId('Id') || '0'),
          idTipo: parseInt(getId('IdTipo') || '0'),
          descripcion: getId('Descripcion') || '',
          valor: parseFloat(getId('Valor') || '0'),
          costo: parseFloat(getId('Costo') || '0')
        });
      });
    } else {
      items.forEach((item: Element) => {
        const getId = (name: string) => item.querySelector(name)?.textContent;
        productos.push({
          id: parseInt(getId('Id') || '0'),
          idTipo: parseInt(getId('IdTipo') || '0'),
          descripcion: getId('Descripcion') || '',
          valor: parseFloat(getId('Valor') || '0'),
          costo: parseFloat(getId('Costo') || '0')
        });
      });
    }
    console.log('Productos parseados:', productos);
    return productos;
  }

  agregarProducto(): void {
    if (this.nuevoProducto.descripcion.trim() && this.nuevoProducto.idTipo > 0) {
      this.productoService.insertar(this.nuevoProducto.idTipo, this.nuevoProducto.descripcion, this.nuevoProducto.valor, this.nuevoProducto.costo).subscribe({
        next: (resp) => {
          console.log('Producto insertado:', resp);
          this.nuevoProducto = { id: 0, idTipo: 0, descripcion: '', valor: 0, costo: 0 };
          this.cargarProductos();
        },
        error: (err) => console.error('Error insertando producto:', err)
      });
    }
  }

  editarProducto(producto: Producto): void {
    this.editandoProducto = { ...producto };
  }

  guardarEdicionProducto(): void {
    if (this.editandoProducto) {
      this.productoService.actualizar(this.editandoProducto.id, this.editandoProducto.idTipo, this.editandoProducto.descripcion, this.editandoProducto.valor, this.editandoProducto.costo).subscribe({
        next: () => {
          this.editandoProducto = null;
          this.cargarProductos();
        },
        error: (err) => console.error('Error actualizando producto:', err)
      });
    }
  }

  cancelarEdicionProducto(): void {
    this.editandoProducto = null;
  }

  eliminarProducto(id: number): void {
    if (confirm('Eliminar este producto?')) {
      this.productoService.eliminar(id).subscribe({
        next: () => this.cargarProductos(),
        error: (err) => console.error('Error eliminando producto:', err)
      });
    }
  }

  getNombreTipo(idTipo: number): string {
    const tipo = this.tiposProducto.find(t => t.id === idTipo);
    return tipo ? tipo.tipo : 'Sin tipo';
  }
}
