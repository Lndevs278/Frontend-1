import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  private base = "http://localhost:8080/";

  constructor(private http: HttpClient) { }

  // todo: add interfaces
  login(body: any): Observable<any> {
    return this.http.post(`${this.base}auth/login`, body);
  }

  signup(body: any): Observable<any> {
    return this.http.post(`${this.base}auth/signup`, body);
  }
}
