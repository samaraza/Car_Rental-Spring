import { Component } from '@angular/core';
import { AdminService } from '../../service/admin.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {
  cars : any = [];

  constructor( private adminService: AdminService,
    private message: NzMessageService){}

  ngOnInit(){
    this.getAllCars();

  }

  getAllCars(){
    this.adminService.getAllCars().subscribe((res=>{
      console.log(res);
      res.forEach((element: { processedImg: string; returnedImage: string; })=> {
        console.log('هل توجد صورة؟', element.returnedImage ? 'نعم' : 'لا');
        element.processedImg = 'data:image/jpeg;base64,' + element.returnedImage;
        this.cars.push(element);
        console.log('رابط الصورة:', element.processedImg);
        
      });
    }))
  }

  deletaCar(id:number){
    console.log(id);
    this.adminService.deleteCar(id).subscribe((res=>{
      this.getAllCars();
      this.message.success("Car deleted successfully", { nzDuration: 5000}, )

    }))


  }

}
