import { Component, OnInit } from '@angular/core';
import { Employe } from 'src/app/mesClasses/employe';
import { EmployesService } from 'src/app/mesServices/employes.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-employes-list',
  templateUrl: './employes-list.component.html',
  styleUrls: ['./employes-list.component.css']
})
export class EmployesListComponent implements OnInit {
  [x: string]: any;
  Employes:Employe[] = [];
  employe:Employe=new Employe(0,'','','','',new Date('2024-01-22'));
  idEmpASupprimer!: number;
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
  getListEmploye(){
    this.employesService.getListEmployes().subscribe(
      data=>{this.Employes = data;})
    
  }

  openModalAdd(template:any): void {

    this.modalRefAdd = this.modalService.open(template, {centered:true, backdrop:'static'});

  }

  onSubmit(form:NgForm){
    if (form.valid){
      this.employesService.addEmploye(this.employe).subscribe(
        (response)=>{
          console.log('Employe ajouter avec succes', response);
          this.getListEmploye();
          form.resetForm();
          this.modalRefAdd.close();
        }
      );
      
    }
  }

  isDateNaissanceInvalid(): boolean{
    
    let currentDate = new Date();
    if (!this.employe.datenaissance) {
      return false; // ou gérer l'erreur comme vous le souhaitez
    }
    
    
    return this.employe.datenaissance >currentDate;
  }

}
