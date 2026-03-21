import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './components/app.component';
import { Child1Component } from './components/child1.component';
import { Child2Component } from './components/child2.component';
import { UserComponent } from './components/user.component';
import { NumberFormatPipe } from './helpers/number-format.pipe';
import { Child3Component } from './components/child3.component';
import { Child1Sub1Component } from './components/child1sub1.component';
import { Child2Sub1Component } from './components/child2sub2.component';

@NgModule({
  declarations: [
    AppComponent,
    UserComponent,
    Child1Component,
    Child2Component,
    Child3Component,
    Child1Sub1Component,
    Child2Sub1Component,
    NumberFormatPipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
