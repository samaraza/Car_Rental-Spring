import { Component, OnInit } from '@angular/core';
import { Employe } from 'src/app/mesClasses/employe';
import { EmployesService } from 'src/app/mesServices/employes.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-employes-list',
  templateUrl: './employes-list.component.html',
  styleUrls: ['./employes-list.component.css']
})
export class EmployesListComponent implements OnInit {
  [x: string]: any;
  Employes:Employe[] = [];
  employe:Employe=new Employe(0,'','','','',new Date('2024-01-22'));
  modalRefAdd!: NgbModalRef;
  

  constructor(private employesService: EmployesService,
    private modalService: NgbModal,
    ){}
  ngOnInit(): void {
    this.employesService.getListEmployes().subscribe(
      data => {
        console.log(data);
        this.Employes = data;})
    
  }

  openModalAdd(template:any): void {

    this.modalRefAdd = this.modalService.open(template, {centered:true, backdrop:'static'});

  }

}
