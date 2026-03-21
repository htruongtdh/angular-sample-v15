import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONFIG } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = ChangeDetectionStrategy[cd];
@Component({
  selector: 'app-child1-sub1',
  template: `
    <div class="alert alert-warning">
      <h2>Child 1: Sub 1</h2>
      <button class="btn btn-primary" (click)="handleClick()">Test</button>
    </div>
    {{check()}}
  `,
  changeDetection: cd,
})
export class Child1Sub1Component {
  name = 'Child1_Sub1';

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 2, '#78af5c');
    }
  }
  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 2, '#78af5c');
  }
  check() {
    log(`${this.name}[${cdStr}]: check()!!!`, 2, '#78af5c');
  }
}
