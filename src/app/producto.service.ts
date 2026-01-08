import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private url = 'http://localhost:5234/ProductoService.svc';
  private ns = 'http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models';

  constructor(private http: HttpClient) {}

  private getHeaders(action: string): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/' + action
    });
  }

  listar(): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:ListarProductos/>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('ListarProductos'), responseType: 'text' });
  }

  insertar(idTipo: number, descripcion: string, valor: number, costo: number): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/" xmlns:mod="${this.ns}">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:InsertarProducto>
          <tem:producto>
            <mod:Id>0</mod:Id>
            <mod:IdTipo>${idTipo}</mod:IdTipo>
            <mod:Descripcion>${descripcion}</mod:Descripcion>
            <mod:Valor>${valor}</mod:Valor>
            <mod:Costo>${costo}</mod:Costo>
          </tem:producto>
        </tem:InsertarProducto>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('InsertarProducto'), responseType: 'text' });
  }

  actualizar(id: number, idTipo: number, descripcion: string, valor: number, costo: number): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/" xmlns:mod="${this.ns}">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:ActualizarProducto>
          <tem:producto>
            <mod:Id>${id}</mod:Id>
            <mod:IdTipo>${idTipo}</mod:IdTipo>
            <mod:Descripcion>${descripcion}</mod:Descripcion>
            <mod:Valor>${valor}</mod:Valor>
            <mod:Costo>${costo}</mod:Costo>
          </tem:producto>
        </tem:ActualizarProducto>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('ActualizarProducto'), responseType: 'text' });
  }

  eliminar(id: number): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:EliminarProducto>
          <tem:id>${id}</tem:id>
        </tem:EliminarProducto>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('EliminarProducto'), responseType: 'text' });
  }
}