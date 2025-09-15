import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { BadgeComponent } from '../badge/badge.component';
import { PageProfilComponent } from './page-profil.component';

@NgModule({ declarations: [
        PageProfilComponent,
    BadgeComponent],
    imports: [BrowserModule], exports:[PageProfilComponent],providers: [provideHttpClient(withInterceptorsFromDi())] })
export class PageProfilModule { }
