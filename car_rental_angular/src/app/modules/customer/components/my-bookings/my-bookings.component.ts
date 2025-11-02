import { Component } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { StorageService } from 'src/app/auth/services/storage/storage.service';

@Component({
  selector: 'app-my-bookings',
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.scss']
})
export class MyBookingsComponent {

  bookings : any;
  isSpinning = false;

  constructor(private service: CustomerService,
    private storage: StorageService,
   ){
    this.getMyBookings();
  }

  getMyBookings(){
    
    this.isSpinning = true;
    this.service.getBookingsByUserId().subscribe((res=>{
      this.isSpinning = false;

      console.log('📊 بيانات الحجوزات:', res); // 🔥 تحقق من الهيكل
    
    // تحقق من البيانات
    if (res && res.length > 0) {
      console.log('📅 أول حجز:', res[0]);
      console.log('من تاريخ:', res[0].fromDate);
      console.log('إلى تاريخ:', res[0].toDate);
    }
     
      this.bookings = res;
     

    }))

  }

}
