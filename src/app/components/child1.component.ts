import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONFIG } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = ChangeDetectionStrategy[cd];
@Component({
  selector: 'app-child1',
  template: `
    <h2>Child 1</h2>
    <button class="btn btn-primary" (click)="handleClick()">Test</button>
    <hr>
    <app-child1-sub1></app-child1-sub1>
    {{check()}}
  `,
  // styles: [`:host { display: block; padding: 10px;; background-color: #f7b3b3;}`],
  changeDetection: cd,
})
export class Child1Component {
  name = 'Child1';

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 1, '#52c41a');
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 1, '#52c41a');
    }
  }

  check() {
    log(`${this.name}[${cdStr}]: check()!!!`, 1, '#52c41a');
  }
}
