import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-profil',
    templateUrl: './profil.component.html',
    styleUrls: ['./profil.component.css'],
    standalone: false
})
export class ProfilComponent {
  badges: any[] = [];

    constructor(private http: HttpClient) {}

    ngOnInit() {
    this.http.get<any[]>('assets/badges.json').subscribe(data => {
      this.badges = data;
    });
  }

}
