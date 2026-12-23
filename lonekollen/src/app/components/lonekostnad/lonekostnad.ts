import { Component } from '@angular/core';
import { LonekostnadService } from '../../lonekostnad-service';
import { lonekostnad } from '../../models/lonekostnadperroll';

@Component({
  selector: 'app-lonekostnad',
  standalone: false,
  templateUrl: './lonekostnad.html',
  styleUrl: './lonekostnad.scss',
})
export class Lonekostnad {
  constructor(private lonekostnadService: LonekostnadService) {}

  roles: lonekostnad[] = [];
  clicked = false;

  getLonekostnadPerRoll() {
    if (!this.clicked) {
      this.clicked = true;
      this.lonekostnadService.getLonekostandPerRoll().subscribe({
        next: (lonekostnad) => {
          this.roles = lonekostnad;
          console.log(lonekostnad);
          console.log(this.clicked);
          console.log(this.roles);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.clicked = false;
    }
  }
}
