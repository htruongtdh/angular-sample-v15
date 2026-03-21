import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from "@angular/core";
import { CONFIG, getCDStr } from '../helpers/config';
import { log } from '../helpers/log.helper';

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
      log(`${this.name}[${cdStr}]: ngOnChanges()`, 3, '#13c2c2');
      log(JSON.stringify(changes), 3, '#13c2c2');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log(`${this.name}[${cdStr}]: ngOnInit()`, 3, '#13c2c2');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 3, '#13c2c2');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log(`${this.name}[${cdStr}]: ngAfterContentInit()`, 3, '#13c2c2');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log(`${this.name}[${cdStr}]: ngAfterContentChecked()`, 3, '#13c2c2');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log(`${this.name}[${cdStr}]: ngAfterViewInit()`, 3, '#13c2c2');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log(`${this.name}[${cdStr}]: ngAfterViewChecked()`, 3, '#13c2c2');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log(`${this.name}[${cdStr}]: ngOnDestroy()`, 3, '#13c2c2');
    }
  }

  updateData() {
    this.childData = 'updated';
    // Cần UI update
  }

  check() {
    if (CONFIG.check) {
      log(`${this.name}[${cdStr}]: check()!!!`, 3, '#13c2c2');
    }
    return '';
  }
}
