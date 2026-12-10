import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { BreadcrumbService } from '../../breadcrumb-service';

@Component({
  selector: 'app-breadcrumb',
  standalone: false,
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb {
  etiketter: { text: string; lank: string }[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private breadcrumbtService: BreadcrumbService,
  ) {}

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.etiketter = [];

        const niva1 = this.route.firstChild;
        const niva2 = niva1?.firstChild;

        const etikett1 = niva1?.snapshot.data['breadcrumb'];
        const etikett2 = niva2?.snapshot.data['breadcrumb'];

        this.etiketter.push({
          text: etikett1,
          lank: '/' + niva1?.routeConfig?.path,
        });

        if (etikett2 !== etikett1) {
          this.etiketter.push({
            text: etikett2,
            lank: '',
          });
        }
      }
    });
    this.breadcrumbtService.valtNamn.subscribe((namn) => {
      if (this.etiketter.length === 2) {
        this.etiketter[1].text = namn;
      }
    });
  }
}
