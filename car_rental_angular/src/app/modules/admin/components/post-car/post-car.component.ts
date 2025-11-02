import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../service/admin.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';
import { StorageService } from 'src/app/auth/services/storage/storage.service';

@Component({
  selector: 'app-post-car',
  templateUrl: './post-car.component.html',
  styleUrls: ['./post-car.component.scss']
})
export class PostCarComponent {
postCarForm!: FormGroup

isSpinning:boolean =  false;
selectedFile!: File | null;
imagePreview: string | ArrayBuffer | null | undefined;

listOfOption:Array<{label:string; value:string }> = [];
listOfBrands = ["BMW", "AUDI", "FERRARE", "TESLA", "VOLVO", "TAYOTA", "HONDA", "FORD", "NISSAN", "HYUNDAAI", "LEXUS", "KIA" ];
listOfType = ["Petrol", "Hybrid", "Diesel", "Electric", "CNG"];
listOfTransmission = ["Manual", "Automatic"];
listOfColor = ["Red", "White", "Blue", "Black", "Orange", "Grey", "Silver" ];

constructor(private fb: FormBuilder,
  private adminService: AdminService,
  private message:NzMessageService,
  private router: Router){}

ngOnInit(){
  this.postCarForm = this.fb.group({
    name: [null, Validators.required],
    brand: [null, Validators.required],
    type: [null, Validators.required],
    color: [null, Validators.required],
    transmission: [null, Validators.required],
    price: [null, Validators.required],
    description: [null, Validators.required],
    year: [null, Validators.required],
  })
}

postCar(){

  console.log('📋 Form values:', this.postCarForm.value);
  console.log('🔑 TOKEN:', StorageService.getToken());

  if (!this.selectedFile) {
    this.message.error('Please select an image');
    return;
  }

   // 🔹 التحقق من صحة النموذج
   if (this.postCarForm.invalid) {
    this.message.error('Please fill all required fields');
    return;
  }

  this.isSpinning = true;
  
  const formData: FormData = new FormData();

  const formValues = this.postCarForm.value;
  
  // 🔹 إضافة كل حقل بشكل منفصل
  formData.append('brand', formValues.brand || '');
  formData.append('name', formValues.name || '');
  formData.append('type', formValues.type || '');
  formData.append('color', formValues.color || '');
  formData.append('transmission', formValues.transmission || '');
  formData.append('description', formValues.description || '');
  formData.append('price', (formValues.price || 0).toString());
  
  // 🔹 معالجة السنة
  const yearValue = formValues.year;
  if (yearValue instanceof Date) {
    formData.append('year', yearValue.toISOString());
  } else if (yearValue) {
    formData.append('year', yearValue.toString());
  } else {
    formData.append('year', new Date().toISOString());
  }
  
  // 🔹 إضافة الصورة (هام!)
  formData.append('image', this.selectedFile, this.selectedFile.name);
  console.log('📤 Sending FormData:');
  console.log('  - Brand:', formValues.brand);
  console.log('  - Name:', formValues.name);
  console.log('  - Image:', this.selectedFile.name, this.selectedFile.size + ' bytes');
  
  this.adminService.postCar(formData).subscribe((res) => {
    this.isSpinning = false;
    this.message.success("Car posted successfully", { nzDuration: 5000 });
    this.router.navigateByUrl("/admin/dashboard");
    console.log('✅ Success response:', res);
  }, 
  (error) => {
    this.isSpinning = false;
    this.message.error("Error While posting car", { nzDuration: 5000 });
    console.error("Error details:", error);
    console.error('❌ Error status:', error.status);
    console.error('❌ Error message:', error.message);

    if (error.error) {
      console.error('❌ Error body:', error.error);
  }
}

  );
}






  //console.log(this.postCarForm.value);
  //console.log("TOKEN:", StorageService.getToken());
  //this.isSpinning = true;
  //const formData: FormData = new FormData();
  //formData.append('image',this.selectedFile!);
  //formData.append('brand',this.postCarForm.get('brand')!.value);
  //formData.append('name',this.postCarForm.get('name')!.value);
  //formData.append('type',this.postCarForm.get('type')!.value);
  //formData.append('color',this.postCarForm.get('color')!.value);


  
  //const yearValue = this.postCarForm.get('year')!.value;
  //if (yearValue instanceof Date) {
    //formData.append('year', yearValue.toISOString());
  //} else {
    //formData.append('year', yearValue);
  //}

  //formData.append('transmission',this.postCarForm.get('transmission')!.value);
  //formData.append('description',this.postCarForm.get('description')!.value);
  //formData.append('price',this.postCarForm.get('price')!.value);
  //this.adminService.postCar(formData).subscribe((res)=>{
    //this.isSpinning = false;
    //this.message.success("Car posted successfully", { nzDuration: 5000});
    //this.router.navigateByUrl("/admin/dashboard");
    //console.log(res);

  //},error =>{
    //this.message.error("Error While posting car",{ nzDuration: 5000});
  //}
  //) 
//}

onFileSelected(event:any){
  const file = event.target.files[0];
    
    if (!file) return;

    // 🔹 التحقق من نوع الملف
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.message.error('Please select a valid image (JPEG, PNG, WebP)');
      return;
    }

    // 🔹 التحقق من الحجم (5MB كحد أقصى)
    if (file.size > 5242880) {
      this.message.warning('Image size must be less than 5MB');
      return;
    }

    this.selectedFile = file;
    this.previewImage();
    console.log('🖼️ Selected file:', file.name, file.size + ' bytes', file.type);

}

previewImage(){
  if (!this.selectedFile) return;

  const reader = new FileReader();
  reader.onload = () => {
    this.imagePreview = reader.result;
  };
  reader.readAsDataURL(this.selectedFile);
}

}
