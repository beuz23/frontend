import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  PartnerService
} from '../../services/partner.service';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './partners.html',
  styleUrls: ['./partners.css']
})
export class PartnersComponent
implements OnInit {

  partners: any[] = [];

  name = '';

  sector = '';

  contactPerson = '';

  email = '';

  phone = '';

  partnerType = '';

  agreementDate = '';

  partnershipStatus = '';

  constructor(
    private partnerService:
    PartnerService
  ) {}

  ngOnInit(): void {

    this.loadPartners();

  }

  loadPartners(): void {

    this.partnerService
      .getPartners()
      .subscribe((data: any) => {

        this.partners = data;

      });

  }

  addPartner(): void {

    const partner = {

      name:
        this.name,

      sector:
        this.sector,

      contactPerson:
        this.contactPerson,

      email:
        this.email,

      phone:
        this.phone,

      partnerType:
        this.partnerType,

      agreementDate:
        this.agreementDate,

      partnershipStatus:
        this.partnershipStatus

    };

    this.partnerService
      .addPartner(partner)
      .subscribe(() => {

        this.resetForm();

        this.loadPartners();

      });

  }

  resetForm(): void {

    this.name = '';

    this.sector = '';

    this.contactPerson = '';

    this.email = '';

    this.phone = '';

    this.partnerType = '';

    this.agreementDate = '';

    this.partnershipStatus = '';

  }

  deletePartner(
    id: number
  ): void {

    this.partnerService
      .deletePartner(id)
      .subscribe(() => {

        this.loadPartners();

      });

  }

}