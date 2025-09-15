import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { BadgeComponent } from './badge/badge.component';
import { PageProfilComponent } from './page-profil/page-profil.component';
import { PageProfilModule } from './page-profil/page-profil.module';

@NgModule({ declarations: [
        AppComponent],
    bootstrap: [AppComponent], 
    imports: [BrowserModule,
        AppRoutingModule,PageProfilModule], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class AppModule { }
