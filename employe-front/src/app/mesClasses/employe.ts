export class Employe {
    
    id: number;
    nom: string;
    prenom: string;
    tel: string;
    email: string;
    datenaissance:Date | undefined;

    constructor( id: number,  nom: string,  prenom: string,  tel: string,  email: string, datenaissance: Date) {
       
       this.id = id;
       this.nom = nom;
       this.prenom = prenom;
       this.tel = tel;
       this.email = email;
       this.datenaissance = this.datenaissance;
    }

}
