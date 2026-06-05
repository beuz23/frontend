import {
  Component,
  OnInit,
  AfterViewInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  Router,
  RouterModule
} from '@angular/router';

import Chart from 'chart.js/auto';

import {
  DashboardService
} from '../../services/dashboard.service';

import {
  GradeService
} from '../../services/grade.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent
implements OnInit, AfterViewInit {

  students = 0;

  formations = 0;

  teachers = 0;

  internships = 0;

  partners = 0;

  graduates = 0;

  ranking: any[] = [];

  chart: any;

  notifications: string[] = [

    'Bienvenue dans le système UCHK',

    'Nouveau compte rendu disponible',

    'Nouveau document administratif ajouté',

    'Nouveau partenaire enregistré',

    'Nouveau stage enregistré'

  ];

  showNotifications = false;

  constructor(
    private router: Router,
    private dashboardService: DashboardService,
    private gradeService: GradeService
  ) {}

  ngOnInit(): void {

    this.loadStats();

    this.loadRanking();

  }

  ngAfterViewInit(): void {

    this.createChart();

  }

  loadStats(): void {

    this.dashboardService
      .getStats()
      .subscribe((data: any) => {

        this.students =
          data.students || 0;

        this.formations =
          data.formations || 0;

        this.teachers =
          data.teachers || 0;

        this.internships =
          data.internships || 0;

        this.partners =
          data.partners || 0;

        this.graduates =
          data.graduates || 0;

        if (this.chart) {

          this.chart.data.datasets[0].data = [

            this.students,

            this.formations,

            this.teachers,

            this.internships,

            this.partners,

            this.graduates

          ];

          this.chart.update();

        }

      });

  }

  loadRanking(): void {

    this.gradeService
      .getRanking()
      .subscribe((data: any) => {

        this.ranking = data;

      });

  }

  createChart(): void {

    this.chart = new Chart(
      'statsChart',
      {

        type: 'bar',

        data: {

          labels: [

            'Étudiants',

            'Formations',

            'Enseignants',

            'Stages',

            'Partenaires',

            'Diplômés'

          ],

          datasets: [

            {

              label:
              'Statistiques générales',

              data: [

                this.students,

                this.formations,

                this.teachers,

                this.internships,

                this.partners,

                this.graduates

              ]

            }

          ]

        },

        options: {

          responsive: true,

          maintainAspectRatio: false

        }

      }

    );

  }

  getRole(): string {

    return localStorage.getItem(
      'role'
    ) || '';

  }

  logout(): void {

    localStorage.removeItem(
      'token'
    );

    localStorage.removeItem(
      'role'
    );

    this.router.navigate([
      '/'
    ]);

  }

}