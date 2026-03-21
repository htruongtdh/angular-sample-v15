import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from "@angular/core";
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';

const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);

// Child: Tự xử lý mọi thứ
@Component({
  selector: 'app-child3',
  template: `
    <div>
      <p>Child data: {{ childData }}</p>
      <button (click)="updateData()">Update</button>
    </div>
    {{check()}}
  `,
  changeDetection: ChangeDetectionStrategy.OnPush // Hoặc Default
})
export class Child3Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child3';
  childData = 'initial';
  
  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', 3, cdStr, '#13c2c2');
      log(JSON.stringify(changes), 3, '#13c2c2');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', 3, cdStr, '#13c2c2');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', 3, cdStr, '#13c2c2');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', 3, cdStr, '#13c2c2');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', 3, cdStr, '#13c2c2');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', 3, cdStr, '#13c2c2');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', 3, cdStr, '#13c2c2');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', 3, cdStr, '#13c2c2');
    }
  }

  updateData() {
    this.childData = 'updated';
    // Cần UI update
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'check view!!! ☢️', 3, cdStr, '#13c2c2');
    }
    return '';
  }
}
