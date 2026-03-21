import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DATA } from '../helpers/fakeData';
import { CONFIG } from '../helpers/config';
import { log } from '../helpers/log.helper';

const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = ChangeDetectionStrategy[cd];

@Component({
  selector: 'app-child2',
  template: `
    <h2>Child 2: Static List</h2>
    <button class="btn btn-primary" (click)="handleClick()">Test</button>
    <hr>
    <app-child2-sub1></app-child2-sub1>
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
export class Child2Component { 
  name = 'Child2';
  title = 'my-app';
  data: any[] = [];

  ngOnInit() {
    this.data = [...DATA];
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 1, '#1677ff');
  }

  ngDoCheck() {
    if(CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 1, '#1677ff');
    }
  }

  check() {
    log(`${this.name}[${cdStr}]: check()!!!`, 1, '#1677ff');
  }
}
