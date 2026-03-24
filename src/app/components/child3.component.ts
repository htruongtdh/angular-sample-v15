import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from "@angular/core";
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';

const cd = CONFIG.forceStrategy != undefined ? CONFIG.forceStrategy : ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);

// Child: Tự xử lý mọi thứ
@Component({
  selector: 'app-child3',
  template: `
    <div>
      <p>Child data: {{ childData }}</p>
      <button class="btn btn-primary" (click)="updateData()">Update</button>
    </div>
    {{check()}}
  `,
  changeDetection: ChangeDetectionStrategy.OnPush // Hoặc Default
})
export class Child3Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child3';
  childData = 'initial';
  lv = 1;
  
  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', this.lv, cdStr, '#13c2c2');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', this.lv, cdStr, '#13c2c2');
    }
  }

  updateData() {
    this.childData = 'updated'; 
    log3(this.name, 'clicked', this.lv, cdStr, '#13c2c2');
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', this.lv, cdStr, '#13c2c2');
    }
    return '';
  }
}
