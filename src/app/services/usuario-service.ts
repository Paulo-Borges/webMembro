import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MembroListar } from '../Models/Membro';
import { ApiResponse } from '../Models/Response';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {

  // ApiUrl = environment.UrlApi;

  private ApiUrl = `${environment.UrlApi}/Membro`;

  private http = inject(HttpClient);

  GetMembros(): Observable<ApiResponse<MembroListar[]>> {
    return this.http.get<ApiResponse<MembroListar[]>>(this.ApiUrl);
  }



  DeletarMembro(id: number | undefined): Observable<ApiResponse<MembroListar[]>> {
    return this.http.delete<ApiResponse<MembroListar[]>>(`${this.ApiUrl}?Id=${id}`);
  }

  criarMembro(membro: MembroListar): Observable<ApiResponse<MembroListar[]>> {
    return this.http.post<ApiResponse<MembroListar[]>>(this.ApiUrl,membro)
  }

  GetMembroId(id: number): Observable<ApiResponse<MembroListar>> {
    return this.http.get<ApiResponse<MembroListar>>(`${this.ApiUrl}/${id}`);

  }

}
