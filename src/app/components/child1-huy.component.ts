import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy != undefined ? CONFIG.forceStrategy : ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);
@Component({
  selector: 'app-child1-huy',
  template: `
    <div class="alert alert-warning">
      <h2>Child 1: HUY</h2>
      <button class="btn btn-primary" (click)="handleClick()">Test</button>
      <hr>
      <app-child1-huy-suba></app-child1-huy-suba>
    </div>
    {{check()}}
  `,
  changeDetection: cd,
})
export class Child1HuyComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child1_Huy';

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', 2, cdStr, '#7745c8');
      log(JSON.stringify(changes), 2, '#7745c8');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', 2, cdStr, '#7745c8');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', 2, cdStr, '#7745c8');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', 2, cdStr, '#7745c8');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', 2, cdStr, '#7745c8');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', 2, cdStr, '#7745c8');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', 2, cdStr, '#7745c8');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', 2, cdStr, '#7745c8');
    }
  }

  handleClick() {
    log3(this.name, 'clicked', 2, cdStr, '#7745c8');
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', 2, cdStr, '#7745c8');
    }
    return '';
  }
}
