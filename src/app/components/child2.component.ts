import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { DATA } from '../helpers/fakeData';
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';

const cd = ChangeDetectionStrategy.OnPush; // CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);

@Component({
  selector: 'app-child2',
  template: `
    <h2>Child 2: Static List</h2>
    <button class="btn btn-primary" (click)="handleClick()">Test</button>
    <hr>
    <app-child2-hoang></app-child2-hoang>
    <hr>
    <div style="
      overflow-y: scroll;
      max-height: 125px;
      background: #ddd;">
      <table class="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let item of data">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.email }}</td>
            <td>{{ item.age }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    {{check()}}
  `,
  // styles: [`:host { display: block; padding: 10px; background-color: #b9b7ff;}`],
  changeDetection: cd,
})
export class Child2Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child2';
  title = 'my-app';
  data: any[] = [];

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', 1, cdStr, '#1677ff');
      log(JSON.stringify(changes), 1, '#1677ff');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', 1, cdStr, '#1677ff');
    }
    this.data = [...DATA];
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', 1, cdStr, '#1677ff');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', 1, cdStr, '#1677ff');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', 1, cdStr, '#1677ff');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', 1, cdStr, '#1677ff');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', 1, cdStr, '#1677ff');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', 1, cdStr, '#1677ff');
    }
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 1, '#1677ff');
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', 1, cdStr, '#1677ff');
    }
    return '';
  }
}
