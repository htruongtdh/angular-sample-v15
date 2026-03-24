import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './components/app.component';
import { Child1Component } from './components/child1.component';
import { Child2Component } from './components/child2.component';
import { UserComponent } from './components/user.component';
import { NumberFormatPipe } from './helpers/number-format.pipe';
import { Child3Component } from './components/child3.component';
import { Child1HuyComponent } from './components/child1-huy.component';
import { Child2HoangComponent } from './components/child2-hoang.component';
import { Child1HuySubAComponent } from './components/child1-huy-suba.component';
import { Child2TableComponent } from './components/child2-table.component';
import { Child2Table2Component } from './components/child2-table2.component';

@NgModule({
  declarations: [
    AppComponent,
    UserComponent,
    Child1Component,
    Child2Component,
    Child3Component,
    Child1HuyComponent,
    Child2HoangComponent,
    Child1HuySubAComponent,
    Child2TableComponent,
    Child2Table2Component,
    NumberFormatPipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
