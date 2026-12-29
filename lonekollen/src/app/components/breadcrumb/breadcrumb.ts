import { Component } from '@angular/core';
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
    private activatedRoute: ActivatedRoute,
    private brodsmulaService: BrodsmulaService
  ) {}

  brodsmulor: { text: string; lank: string }[] = [];

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.brodsmulor = [];
        const text1 = this.activatedRoute.snapshot.firstChild?.data['brodsmula'];
        const text2 = this.activatedRoute.snapshot.firstChild?.firstChild?.data['brodsmula'];
        const path = '/' + this.activatedRoute.snapshot.firstChild?.routeConfig?.path;
        this.brodsmulor.push({ text: text1, lank: path });
        if (text2 && text2 !== text1) {
          this.brodsmulor.push({ text: text2, lank: '' });
        }
      }
    });

    // 2. Lyssna på namnet en gång. När Employee skickar ett namn
    //    byts texten i den andra brödsmulan ut, om den finns.
    this.brodsmulaService.valtNamn.subscribe((namn) => {
      if (namn && this.brodsmulor.length > 1) {
        this.brodsmulor[1].text = namn;
      }
    });
  }
}
