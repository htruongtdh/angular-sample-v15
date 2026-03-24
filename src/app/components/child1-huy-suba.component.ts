import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr, getFullCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy != undefined ? CONFIG.forceStrategy : ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);
@Component({
  selector: 'app-child1-huy-suba',
  template: `
    <div class="alert alert-warning">
      <h2>Child 1: HUY - Sub A</h2>
      <button class="btn btn-primary" (click)="handleClick()">Test</button>
    </div>
    {{check()}}
  `,
  changeDetection: cd,
})
export class Child1HuySubAComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child1_Huy_SubA';
  lv = 3;

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log(`${this.name}[${cdStr}]: ngOnChanges()`, this.lv, '#ba559d');
      log(JSON.stringify(changes), this.lv, '#ba559d');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log(`${this.name}[${cdStr}]: ngOnInit()`, this.lv, '#ba559d');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, this.lv, '#ba559d');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log(`${this.name}[${cdStr}]: ngAfterContentInit()`, this.lv, '#ba559d');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log(`${this.name}[${cdStr}]: ngAfterContentChecked()`, this.lv, '#ba559d');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log(`${this.name}[${cdStr}]: ngAfterViewInit()`, this.lv, '#ba559d');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log(`${this.name}[${cdStr}]: ngAfterViewChecked()`, this.lv, '#ba559d');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log(`${this.name}[${cdStr}]: ngOnDestroy()`, this.lv, '#ba559d');
    }
  }

  handleClick() {
    log(`${this.name}${getFullCDStr(cd)}: clicked`, this.lv, '#ba559d');
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', this.lv, cdStr, '#ba559d');
    }
    return '';
  }
}
