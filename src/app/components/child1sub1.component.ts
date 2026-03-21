import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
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
      log(`${this.name}[${cdStr}]: ngOnChanges()`, 2, '#78af5c');
      log(JSON.stringify(changes), 2, '#78af5c');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log(`${this.name}[${cdStr}]: ngOnInit()`, 2, '#78af5c');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 2, '#78af5c');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log(`${this.name}[${cdStr}]: ngAfterContentInit()`, 2, '#78af5c');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log(`${this.name}[${cdStr}]: ngAfterContentChecked()`, 2, '#78af5c');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log(`${this.name}[${cdStr}]: ngAfterViewInit()`, 2, '#78af5c');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log(`${this.name}[${cdStr}]: ngAfterViewChecked()`, 2, '#78af5c');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log(`${this.name}[${cdStr}]: ngOnDestroy()`, 2, '#78af5c');
    }
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 2, '#78af5c');
  }

  check() {
    if (CONFIG.check) {
      log(`${this.name}[${cdStr}]: check()!!!`, 2, '#78af5c');
    }
    return '';
  }
}
