import { Component } from '@angular/core';
import { Brodsmula } from '../../models/brodsmula';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';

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
  ) {}

  smulor: Brodsmula[] = [];

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const delar = event.url.split('/');
        const text = this.route.firstChild?.snapshot.data['brodsmula'];
        console.log(this.route.firstChild?.snapshot.data);
        this.smulor = [];
        this.smulor.push({ text: text, lank: `/${delar[1]}` });
      }
    });
  }
}
