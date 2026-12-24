import { Component } from '@angular/core';
import { Brodsmula } from '../../models/brodsmula';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { BrodsmulaService } from '../../brodsmula-service';

@Component({
  selector: 'app-breadcrumb',
  standalone: false,
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private brodsmulaService: BrodsmulaService,
  ) {}

  smulor: Brodsmula[] = [];

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const delar = event.url.split('/');
        const text = this.route.firstChild?.snapshot.data['brodsmula'];
        const text2 = this.route.firstChild?.firstChild?.snapshot.data['brodsmula'];
        console.log(this.route.firstChild?.snapshot.data);
        this.smulor = [];
        this.smulor.push({ text: text, lank: `/${delar[1]}` });
        if (text2 && text2 !== text) {
          this.smulor.push({ text: text2, lank: '' });
        }
      }
    });
    this.brodsmulaService.valtNamn.subscribe((namn) => {
      if (this.smulor.length === 2) {
        this.smulor[1].text = namn;
      }
    });
  }
}
