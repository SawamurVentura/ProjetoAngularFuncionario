import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Funcionario } from '../Models/Funcionarios';
import { Response } from '../Models/Response';
@Injectable({
  providedIn: 'root'
})
export class FuncionarioService {

  private apiUrl = `${environment.ApiUrl}/Funcionario`;
  constructor( private Http: HttpClient ) { }

  GetFuncionarios(): Observable<Response<Funcionario[]>> {
    return this.Http.get<Response<Funcionario[]>>(this.apiUrl);
  }

  GetFuncionarioById(id: number): Observable<Response<Funcionario>> {
    const url = `${this.apiUrl}/${id}`;
    return this.Http.get<Response<Funcionario>>(url);
  }

  CreateFuncionario(funcionario: Funcionario): Observable<Response<Funcionario[]>> {
    return this.Http.post<Response<Funcionario[]>>(this.apiUrl, funcionario);
  }

  EditarFuncionario(funcionario: Funcionario): Observable<Response<Funcionario[]>> {
    const url = `${this.apiUrl}`;
    return this.Http.put<Response<Funcionario[]>>(url, funcionario);
  }

  InativarFuncionario(id: number): Observable<Response<Funcionario[]>> {
    const url = `${this.apiUrl}/InativaFuncionario/${id}`;
    return this.Http.put<Response<Funcionario[]>>(url, id);
  }

  ExcluirFuncionario(id: number): Observable<Response<Funcionario[]>> {
    const url = `${this.apiUrl}/${id}`;
    return this.Http.delete<Response<Funcionario[]>>(url);
  }
}
