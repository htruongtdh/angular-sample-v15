import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);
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
export class Child1Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child1';

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log(`${this.name}[${cdStr}]: ngOnChanges()`, 1, '#52c41a');
      log(JSON.stringify(changes), 1, '#52c41a');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log(`${this.name}[${cdStr}]: ngOnInit()`, 1, '#52c41a');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 1, '#52c41a');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log(`${this.name}[${cdStr}]: ngAfterContentInit()`, 1, '#52c41a');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log(`${this.name}[${cdStr}]: ngAfterContentChecked()`, 1, '#52c41a');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log(`${this.name}[${cdStr}]: ngAfterViewInit()`, 1, '#52c41a');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log(`${this.name}[${cdStr}]: ngAfterViewChecked()`, 1, '#52c41a');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log(`${this.name}[${cdStr}]: ngOnDestroy()`, 1, '#52c41a');
    }
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 1, '#52c41a');
  }

  check() {
    if (CONFIG.check) {
      log(`${this.name}[${cdStr}]: check()!!!`, 1, '#52c41a');
    }
    return '';
  }
}
