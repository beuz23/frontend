import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  DocumentService
} from '../../services/document.service';

import {
  UploadService
} from '../../services/upload.service';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './documents.html',
  styleUrls: ['./documents.css']
})
export class DocumentsComponent
implements OnInit {

  documents: any[] = [];

  title = '';

  type = '';

  dateDocument = '';

  description = '';

  sender = '';

  confidentialityLevel = '';

  selectedFile:
  File | null = null;

  constructor(

    private documentService:
    DocumentService,

    private uploadService:
    UploadService

  ) {}

  ngOnInit(): void {

    this.loadDocuments();

  }

  loadDocuments(): void {

    this.documentService
      .getDocuments()
      .subscribe((data: any) => {

        this.documents = data;

      });

  }

  onFileSelected(
    event: any
  ): void {

    this.selectedFile =
      event.target.files[0];

  }

  addDocument(): void {

    if (
      !this.selectedFile
    ) {

      alert(
        'Choisissez un fichier PDF'
      );

      return;

    }

    this.uploadService
      .upload(
        this.selectedFile
      )
      .subscribe({

        next: (
          uploadedFileName
        ) => {

          const document = {

            title:
              this.title,

            type:
              this.type,

            dateDocument:
              this.dateDocument,

            description:
              this.description,

            sender:
              this.sender,

            confidentialityLevel:
              this.confidentialityLevel,

            fileName:
              uploadedFileName

          };

          this.documentService
            .addDocument(
              document
            )
            .subscribe(() => {

              this.resetForm();

              this.loadDocuments();

            });

        },

        error: (
          error
        ) => {

          console.error(
            error
          );

        }

      });

  }

  resetForm(): void {

    this.title = '';

    this.type = '';

    this.dateDocument = '';

    this.description = '';

    this.sender = '';

    this.confidentialityLevel = '';

    this.selectedFile = null;

  }

  deleteDocument(
    id: number
  ): void {

    this.documentService
      .deleteDocument(id)
      .subscribe(() => {

        this.loadDocuments();

      });

  }

}