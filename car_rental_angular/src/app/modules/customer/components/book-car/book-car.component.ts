import { Component } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StorageService } from 'src/app/auth/services/storage/storage.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-book-car',
  templateUrl: './book-car.component.html',
  styleUrls: ['./book-car.component.scss']
})
export class BookCarComponent {
bookCar(arg0: any) {
throw new Error('Method not implemented.');
}

  carId:number = this.activatedRoute.snapshot.params["id"];
  car:any;
  processedImage:any;
  validateForm!: FormGroup;
  isSpinning = false
  dateFormat!: "DD-MM-YYYY";

  constructor(private service:CustomerService,
    private activatedRoute:ActivatedRoute,
    private fb:FormBuilder,
    private message : NzMessageService,
    private router: Router){}

  ngOnInit(){
    console.log('👤 User ID:', StorageService.getUserId());
    console.log('👤 User Role:', StorageService.getUserRole());
    console.log('🔐 Full Token:', StorageService.getToken());
    console.log('🚗 Car ID:', this.carId);
    this.validateForm= this.fb.group({
      toDate:[null,Validators.required],
      fromDate:[null,Validators.required],
    })
    this.getCarById();
  }

  getCarById(){
    this.service.getCarById(this.carId).subscribe((res=>{
      console.log(res);
      this.processedImage ='data:image/jpeg;base64,' + res.returnedImage;
      this.car = res;
    }))
  }

  bookACar(data:any){
    //console.log('📅 Booking data from form:', data);
    console.log(data);

  // ✅ تحقق أولاً من أن المستخدم اختار التاريخين
  if (!data.fromDate || !data.toDate) {
    alert("⚠️ Please select the start date and end date first");
    return;
  }

  // ✅ تحويل التواريخ إلى كائنات Date للمقارنة
  const from = new Date(data.fromDate);
  const to = new Date(data.toDate);

  // ✅ تحقق من المنطق: يجب أن يكون to بعد from
  if (to < from) {
    alert("⚠️ The end date must be after the start date");
    return;
  }

   // ✅ تحقق من المدة (عدد الأيام بين التاريخين)
   const days = (to.getTime() - from.getTime()) / (1000 * 3600 * 24);
   if (days > 30) {
     alert(" ⚠️You cannot book for more than 30 days");
     return;
   }

   // ✅ إذا كانت التواريخ صحيحة والمدة منطقية
  this.isSpinning = true;


    //this.isSpinning = true;
    let bookACarDto= {
      toDate: data.toDate.toISOString().split('T')[0],
      fromDate:data.fromDate.toISOString().split('T')[0],
      userId: StorageService.getUserId(),
      carId: this.carId
    }
    this.service.bookACar(bookACarDto).subscribe((res)=>{
      console.log(res);
      this.message.success("Booking request submitted successfully", { nzDuration: 5000});
      this.router.navigateByUrl("/customer/dashboard");
    },error => {
      this.message.error("Somthing went Wrong", { nzDuration: 5000});
    }
    
    )

  }



}
