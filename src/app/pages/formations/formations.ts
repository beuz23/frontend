import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  FormationService
} from '../../services/formation.service';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './formations.html',
  styleUrl: './formations.css'
})
export class Formations
implements OnInit {

  formations: any[] = [];

  nom = '';

  description = '';

  dateDebut = '';

  dateFin = '';

  typeFormation = '';

  niveau = '';

  montantFinancement:
  number | null = null;

  typeFinancement = '';

  nombreHommes:
  number | null = null;

  nombreFemmes:
  number | null = null;

  constructor(
    private formationService:
    FormationService
  ) {}

  ngOnInit(): void {

    this.loadFormations();

  }

  loadFormations(): void {

    this.formationService
      .getFormations()
      .subscribe((data: any) => {

        this.formations = data;

      });

  }

  addFormation(): void {

    const formation = {

      nom:
        this.nom,

      description:
        this.description,

      dateDebut:
        this.dateDebut,

      dateFin:
        this.dateFin,

      typeFormation:
        this.typeFormation,

      niveau:
        this.niveau,

      montantFinancement:
        this.montantFinancement,

      typeFinancement:
        this.typeFinancement,

      nombreHommes:
        this.nombreHommes,

      nombreFemmes:
        this.nombreFemmes

    };

    this.formationService
      .addFormation(
        formation
      )
      .subscribe(() => {

        this.resetForm();

        this.loadFormations();

      });

  }

  resetForm(): void {

    this.nom = '';

    this.description = '';

    this.dateDebut = '';

    this.dateFin = '';

    this.typeFormation = '';

    this.niveau = '';

    this.montantFinancement = null;

    this.typeFinancement = '';

    this.nombreHommes = null;

    this.nombreFemmes = null;

  }

  deleteFormation(
    id: number
  ): void {

    this.formationService
      .deleteFormation(id)
      .subscribe(() => {

        this.loadFormations();

      });

  }

}