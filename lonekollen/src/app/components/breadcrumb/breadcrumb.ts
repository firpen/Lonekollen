import { Component } from '@angular/core';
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
    private activatedRoute: ActivatedRoute,
  ) {}

  brodsmulor: { text: string; lank: string }[] = [];

  ngOnInit() {
    this.router.events.subscribe({
      next: (event) => {
        if (event instanceof NavigationEnd) {
          this.brodsmulor = [];
          console.log(event);
          console.log(this.activatedRoute.snapshot.firstChild?.routeConfig?.path);
          const text1 = this.activatedRoute.snapshot.firstChild?.data['brodsmula'];
          const text2 = this.activatedRoute.snapshot.firstChild?.firstChild?.data['brodsmula'];
          const path = this.activatedRoute.snapshot.firstChild?.routeConfig?.path;
          if (path) {
            this.brodsmulor.push({ text: text1, lank: path });
          }
          if (text2 && text2 != text1) {
            this.brodsmulor.push({ text: text2, lank: '' });
          }
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
