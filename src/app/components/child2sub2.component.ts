import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONFIG } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = ChangeDetectionStrategy[cd];
@Component({
  selector: 'app-child2-sub1',
  template: `
    <div class="alert alert-warning">
      <h2>Child 2: Sub 1</h2>
      <button class="btn btn-primary" (click)="handleClick()">Test</button>
    </div>
    {{check()}}
  `,
  changeDetection: cd,
})
export class Child2Sub1Component {
  name = 'Child2_Sub1';

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 2, '#75abf6');
    }
  }
  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 2, '#75abf6');
  }
  check() {
    log(`${this.name}[${cdStr}]: check()!!!`, 2, '#75abf6');
  }
}
