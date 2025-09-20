import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Contentservice {
  private base = "http://localhost:8080";
  
  constructor(
    private http: HttpClient
  ) { }
  
  makeRequestWithHeaders() {
    const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') || '{}')?.token : '';

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });

    return headers;
  }
  
  getSubjects(): Observable<any> {
    return this.http.get(`${this.base}/content/subjects/all`, { headers: this.makeRequestWithHeaders() });
  }

  getUsers(): Observable<any> {
    return this.http.get(`${this.base}/users/all`, { headers: this.makeRequestWithHeaders() });
  }

}
