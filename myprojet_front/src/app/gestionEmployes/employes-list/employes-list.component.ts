import { Component, OnInit } from '@angular/core';
import { Employe } from 'src/app/mesClasses/employe';
import { EmployesService } from 'src/app/mesServices/employes.service';
import { NgbModal } from {@ng-bootstrap/ng-bootstrap};

@Component({
  selector: 'app-employes-list',
  templateUrl: './employes-list.component.html',
  styleUrls: ['./employes-list.component.css']
})
export class EmployesListComponent implements OnInit{
  Employes:Employe[] = [];
  employe:Employe=new Employe(0,'','','','');
  
  constructor(private emloyesService: EmployesService,
    private modalService: NgbModal){}
  ngOnInit(): void {

    this.emloyesService.getListEmployes().subscribe(
      data => {
        console.log(data);
        this.Employes = data;})
    
  }

  openModalAdd(template:any){

    this.modalRefAdd = this.modalService.open(template);

  }

}
