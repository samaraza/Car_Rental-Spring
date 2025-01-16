import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employe } from '../mesClasses/employe';

@Injectable({
  providedIn: 'root'
})
export class EmployesService {
  private apiURL = "http://localhost:8080/api/emp/listeEmp";

  constructor(private httpClient:HttpClient) { }

  getListEmployes(): Observable<Employe[]>{
    return this.httpClient.get<Employe[]>(this.apiURL);
  }

}
