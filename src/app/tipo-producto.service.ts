import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TipoProductoService {
  private url = 'http://localhost:5234/TipoProductoService.svc';
  private ns = 'http://schemas.datacontract.org/2004/07/ServicioClientesSOA.Models';

  constructor(private http: HttpClient) {}

  private getHeaders(action: string): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/' + action
    });
  }

  listar(): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:ListarTiposProducto/>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('ListarTiposProducto'), responseType: 'text' });
  }

  insertar(tipo: string): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/" xmlns:mod="${this.ns}">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:InsertarTipoProducto>
          <tem:tipoProducto>
            <mod:Id>0</mod:Id>
            <mod:Tipo>${tipo}</mod:Tipo>
          </tem:tipoProducto>
        </tem:InsertarTipoProducto>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('InsertarTipoProducto'), responseType: 'text' });
  }

  actualizar(id: number, tipo: string): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/" xmlns:mod="${this.ns}">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:ActualizarTipoProducto>
          <tem:tipoProducto>
            <mod:Id>${id}</mod:Id>
            <mod:Tipo>${tipo}</mod:Tipo>
          </tem:tipoProducto>
        </tem:ActualizarTipoProducto>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('ActualizarTipoProducto'), responseType: 'text' });
  }

  eliminar(id: number): Observable<string> {
    const body = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tem="http://tempuri.org/">
      <soapenv:Header/>
      <soapenv:Body>
        <tem:EliminarTipoProducto>
          <tem:id>${id}</tem:id>
        </tem:EliminarTipoProducto>
      </soapenv:Body>
    </soapenv:Envelope>`;
    return this.http.post(this.url, body, { headers: this.getHeaders('EliminarTipoProducto'), responseType: 'text' });
  }
}