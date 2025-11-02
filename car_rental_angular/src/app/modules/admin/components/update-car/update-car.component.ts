import { Component } from '@angular/core';
import { AdminService } from '../../service/admin.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BooleanInput } from 'ng-zorro-antd/core/types';
import { NzMessageService } from 'ng-zorro-antd/message';
import { StorageService } from 'src/app/auth/services/storage/storage.service';

@Component({
  selector: 'app-update-car',
  templateUrl: './update-car.component.html',
  styleUrls: ['./update-car.component.scss']
})
export class UpdateCarComponent {
[x: string]: any;
submitForm() {
throw new Error('Method not implemented.');
}

postCar() {
throw new Error('Method not implemented.');
}

  carId:number=this.activatedRoute.snapshot.params["id"];
  imgChanged: boolean = false;
  selectedFile: any;
  imagePreview!: string | ArrayBuffer | null;
  existingImage :string | null = null;
  updateForm! :FormGroup;
  isSpinning= false;

  listOfOption:Array<{label:string; value:string }> = [];
  listOfBrands = ["BMW", "AUDI", "FERRARE", "TESLA", "VOLVO", "TAYOTA", "HONDA", "FORD", "NISSAN", "HYUNDAAI", "LEXUS", "KIA" ];
  listOfType = ["Petrol", "Hybrid", "Diesel", "Electric", "CNG"];
  listOfTransmission = ["Manual", "Automatic"];
  listOfColor = ["Red", "White", "Blue", "Black", "Orange", "Grey", "Silver" ];
  

  constructor(private adminService: AdminService,
    private activatedRoute: ActivatedRoute,
    private fb:FormBuilder,
    private message: NzMessageService,
    private router: Router){}

    ngOnInit(){
      this.updateForm = this.fb.group({
        name: [null, Validators.required],
        brand: [null, Validators.required],
        type: [null, Validators.required],
        color: [null, Validators.required],
        transmission: [null, Validators.required],
        price: [null, Validators.required],
        description: [null, Validators.required],
        year: [null, Validators.required],
        
      })
    
      this.getCarById();

    }

    getCarById(){
      
      this.isSpinning = true;
      this.adminService.getCarById(this.carId).subscribe((res=>{
        
      this.isSpinning = false;
        //console.log(res);
        const carDto = res;
        this.existingImage = 'data:image/jpeg;base64,' + res.returnedImage;

        if (carDto.year) {
          // إذا كانت السنة تأتي كـ Date string، يمكن تحويلها للتنسيق المناسب
          const yearValue = this['formatYearForForm'](carDto.year);
          carDto.year = yearValue;
        }
        
        this.updateForm.patchValue(carDto);
      }))
    }

    updateCar(){

       // التحقق من صحة النموذج أولاً
    if (this.updateForm.invalid) {
      this.message.error("Please fill all required fields", { nzDuration: 5000 });
      return;
    }

    this.isSpinning = true;
    const formData: FormData = new FormData();

    // إضافة الصورة إذا تم تغييرها
    if (this.imgChanged && this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    // الحصول على جميع القيم مرة واحدة
    const formValues = this.updateForm.getRawValue();

    // إضافة جميع الحقول إلى FormData
    formData.append('brand', formValues.brand || '');
    formData.append('name', formValues.name || '');
    formData.append('type', formValues.type || '');
    formData.append('color', formValues.color || '');
    formData.append('transmission', formValues.transmission || '');
    formData.append('description', formValues.description || '');
    formData.append('price', formValues.price?.toString() || '');

    // معالجة حقل السنة
    if (formValues.year) {
      let yearValue = formValues.year;
      if (yearValue instanceof Date) {
        yearValue = yearValue.toISOString();
      } else if (typeof yearValue === 'string' && yearValue.length === 4) {
        yearValue = `${yearValue}-01-01T00:00:00.000Z`;
      }
      formData.append('year', yearValue);
    } else {
      formData.append('year', '');
    }

    // طباعة محتويات FormData للتأكد
    console.log('📋 FormData contents:');
    formData.forEach((value, key) => {
      console.log(`${key}:`, value);
    });

    // إرسال الطلب
    this.adminService.updateCar(this.carId, formData).subscribe(
      (res) => {
        this.isSpinning = false;
        this.message.success("Car updated successfully", { nzDuration: 5000 });
        this.router.navigateByUrl("/admin/dashboard");
        console.log('✅ Success response:', res);
      },
      (error) => {
        this.isSpinning = false;
        console.error('❌ Update error:', error);
        
        if (error.status === 403) {
          this.message.error("Access denied - Please check your permissions", { nzDuration: 5000 });
        } else if (error.status === 401) {
          this.message.error("Unauthorized - Please login again", { nzDuration: 5000 });
          this.router.navigateByUrl("/login");
        } else {
          this.message.error("Error while updating car: " + error.message, { nzDuration: 5000 });
        }
      }
    );
  }   

    onFileSelected(event:any){
      this.selectedFile = event.target.files[0];
      this.imgChanged = true;
      this.existingImage = null;
      this.previewImage();

    }

    previewImage(){
      const reader = new FileReader();
      reader.onload = () =>{
        this.imagePreview = reader.result;
      }
      reader.readAsDataURL(this.selectedFile);
    }

  // دالة مساعدة لتحويل السنة
  private formatYearForForm(year: string): any {
    if (year && year.includes('T')) {
      try {
        return new Date(year);
      } catch (e) {
        console.warn('Error parsing year:', e);
        return year;
      }
    }
    return year;
  }

}
