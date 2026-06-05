import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  CommunicationService
} from '../../services/communication.service';

@Component({
  selector: 'app-communications',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './communications.html',
  styleUrls: ['./communications.css']
})
export class CommunicationsComponent
implements OnInit {

  communications: any[] = [];

  title = '';

  type = '';

  dateEvent = '';

  description = '';

  author = '';

  roleAccess = '';

  documentPath = '';

  constructor(
    private communicationService:
    CommunicationService
  ) {}

  ngOnInit(): void {

    this.loadCommunications();

  }

  loadCommunications(): void {

    this.communicationService
      .getCommunications()
      .subscribe((data: any) => {

        this.communications = data;

      });

  }

  addCommunication(): void {

    const communication = {

      title:
        this.title,

      type:
        this.type,

      dateEvent:
        this.dateEvent,

      description:
        this.description,

      author:
        this.author,

      roleAccess:
        this.roleAccess,

      documentPath:
        this.documentPath

    };

    this.communicationService
      .addCommunication(
        communication
      )
      .subscribe(() => {

        this.resetForm();

        this.loadCommunications();

      });

  }

  resetForm(): void {

    this.title = '';

    this.type = '';

    this.dateEvent = '';

    this.description = '';

    this.author = '';

    this.roleAccess = '';

    this.documentPath = '';

  }

  deleteCommunication(
    id: number
  ): void {

    this.communicationService
      .deleteCommunication(id)
      .subscribe(() => {

        this.loadCommunications();

      });

  }

}