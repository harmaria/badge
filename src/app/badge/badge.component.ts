import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'badge',
    templateUrl: './badge.component.html',
    styleUrls: ['./badge.component.css'],
    standalone: false
})
export class BadgeComponent {
  badges: any[] = [];

    constructor(private http: HttpClient) {}

    ngOnInit() {
    this.http.get<any[]>('assets/badges.json').subscribe(data => {
      this.badges = data;
    });
  }

}
