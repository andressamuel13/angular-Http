//import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';

// import { AppRoutingModule } from './app-routing-module';
// import { App } from './app';

// @NgModule({
//   declarations: [
//     App
//   ],
//   imports: [
//     BrowserModule,
//     AppRoutingModule
//   ],
//   providers: [
//     provideBrowserGlobalErrorListeners()
//   ],
//   bootstrap: [App]
// })
// export class AppModule { }

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { UserListComponent } from './components/user-list/user-list';
import { CapitalizeNamePipe } from './pipes/capitalize-name-pipe';
import { FilterByCityPipe } from './pipes/filter-by-city-pipe';
import { HttpCustomInterceptor } from './interceptors/http-interceptor';

@NgModule({
  declarations: [
    App,
    UserListComponent,
    CapitalizeNamePipe,
    FilterByCityPipe
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: HttpCustomInterceptor, multi: true }
  ],
  bootstrap: [App]
})
export class AppModule { }

