import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employe } from '../mesClasses/employe';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployesService {
  private apiURL = "http://localhost:8080/add/listemploye"

  constructor(private httpClient:HttpClient) {}

  getListEmployes(): Observable<Employe[]>{
    return this.httpClient.get<Employe[]>(this.apiURL);
  }
}
