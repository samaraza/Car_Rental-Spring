import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from 'src/app/auth/services/storage/storage.service';

const  BASIC_URL = "http://localhost:8080";

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(private http: HttpClient,private storage: StorageService) { }

  getAllCars():Observable<any>{
    return this.http.get(BASIC_URL + "/api/customer/cars",{
      headers: this.createAuthorizationHeader()
    } )
  
  }

  getCarById(carId:number):Observable<any>{
    return this.http.get(BASIC_URL + "/api/customer/car/" + carId,{
      headers: this.createAuthorizationHeader()
    } )
  }

  
  bookACar(bookACarDto: any):Observable<any>{

    console.log('📅 بيانات الحجز المرسلة:', {
      fromDate: bookACarDto.fromDate,
      toDate: bookACarDto.toDate,
      carId: bookACarDto.carId,
      userId: bookACarDto.userId
    });
    return this.http.post(BASIC_URL + "/api/customer/car/book",  bookACarDto,{
      headers: this.createAuthorizationHeader()
    } )
  }

  getBookingsByUserId():Observable<any>{
    return this.http.get(BASIC_URL + "/api/customer/car/bookings/" + StorageService.getUserId(),{
      headers: this.createAuthorizationHeader()
    } )
  }

  searchCar(searchCarDto: any):Observable<any>{
    return this.http.post(BASIC_URL + "/api/customer/car/search", searchCarDto,{
      headers: this.createAuthorizationHeader()
  });
  }

  createAuthorizationHeader():HttpHeaders{

    const token = StorageService.getToken();
    
    if (!token) {
      console.error('❌ No token found in StorageService!');
      return new HttpHeaders();
      
    }
    console.log('🔐 Token:', token.substring(0, 20) + '...'); // 🔥 عرض جزء من التوكن للتdebug
    
    // 🔥 نسخة محسنة مع Content-Type
    return new HttpHeaders({
      'Authorization': 'Bearer ' + token,
      'Content-Type': 'application/json'
    });
  }
    
    
}
