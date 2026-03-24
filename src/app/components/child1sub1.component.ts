import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy != undefined ? CONFIG.forceStrategy : ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);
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
export class Child1Sub1Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child1_Sub1';

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', 2, cdStr, '#78af5c');
      log(JSON.stringify(changes), 2, '#78af5c');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', 2, cdStr, '#78af5c');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', 2, cdStr, '#78af5c');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', 2, cdStr, '#78af5c');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', 2, cdStr, '#78af5c');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', 2, cdStr, '#78af5c');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', 2, cdStr, '#78af5c');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', 2, cdStr, '#78af5c');
    }
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 2, '#78af5c');
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', 2, cdStr, '#78af5c');
    }
    return '';
  }
}
