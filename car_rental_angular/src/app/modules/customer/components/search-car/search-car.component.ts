import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CustomerService } from 'src/app/modules/customer/service/customer.service';

@Component({
  selector: 'app-search-car',
  templateUrl: './search-car.component.html',
  styleUrls: ['./search-car.component.scss']
})
export class SearchCarComponent {

  isSpinning=false;
  cars:any = [];

  searchCarForm!: FormGroup;
  listOfOption:Array<{label:string; value:string }> = [];
  listOfBrands = ["BMW", "AUDI", "FERRARE", "TESLA", "VOLVO", "TAYOTA", "HONDA", "FORD", "NISSAN", "HYUNDAAI", "LEXUS", "KIA" ];
  listOfType = ["Petrol", "Hybrid", "Diesel", "Electric", "CNG"];
  listOfTransmission = ["Manual", "Automatic"];
  listOfColor = ["Red", "White", "Blue", "Black", "Orange", "Grey", "Silver" ];

  constructor(private fb: FormBuilder,
    private service:CustomerService){
    this.searchCarForm = this.fb.group({
      brand: [null],
      type: [null],
      transmission: [null],
      color: [null],

    })
  }

  searchaCar(){
    this.isSpinning = true;
   
    this.service.searchCar(this.searchCarForm.value).subscribe((res)=>{
 
      res.carDtoList.forEach((element: { processedImg: string; returnedImage: string; }) =>{

        element.processedImg = 'data:image/jpeg;base64,' + element.returnedImage;
        this.cars.push(element);
   
      });
      this.isSpinning = false;
    })
  }

}
