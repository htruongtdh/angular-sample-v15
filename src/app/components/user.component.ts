import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';

let cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
// cd = ChangeDetectionStrategy.OnPush;

const cdStr = getCDStr(cd);

@Component({
  selector: 'app-user',
  template: `
    <h2>User Info {{couter}} | {{asyncCouter}} | {{asyncData.counter}}</h2>
    <button class="btn btn-primary" (click)="handleClick()">Test</button>
    <hr>
    <!-- <div>Balance 1 {{user.balance | numberFormat}}</div>
    <div>Balance 2 {{transformNumber(user.balance)}}</div> -->
    <!-- <hr> -->
    <code>{{user|json}}</code>
    {{check()}}
  `,
  // styles: [`:host { display: block; padding: 10px;; background-color: #75da89;}`],
  changeDetection: cd,
})
export class UserComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'User';
  // @Input() increment = 0;
  couter = 0;
  asyncCouter = 0;
  asyncData = { counter: 0 };
  user = { name: 'Huy', age: 30, email: 'huy@gmail.com', balance: 122342342.32 };

  constructor(private cdRef: ChangeDetectorRef) { }

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', 1, cdStr, '#fa8c16');
      log(JSON.stringify(changes), 1, '#fa8c16');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', 1, cdStr, '#fa8c16');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', 1, cdStr, '#fa8c16');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', 1, cdStr, '#fa8c16');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', 1, cdStr, '#fa8c16');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', 1, cdStr, '#fa8c16');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', 1, cdStr, '#fa8c16');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', 1, cdStr, '#fa8c16');
    }
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 1, '#fa8c16');
    this.couter++;

    log(`${this.name}[${cdStr}]: setTimeout waiting...`, 1, '#fa8c16');
    setTimeout(() => {
      log(`${this.name}[${cdStr}]: setTimeout callback`, 1, '#fa8c16');
      this.asyncCouter++;
      this.asyncData = { ...this.asyncData, counter: this.asyncData.counter + 1 };
      // this.cdRef.markForCheck();
    }, 1000);
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', 1, cdStr, '#fa8c16');
    }
    return '';
  }

  transformNumber(value: number | string | null | undefined,
    decimalPlaces: number = 2): string {
    log(`${this.name}[${cdStr}]: transformNumber()`, 1, '#fa8c16');

    // Xử lý các trường hợp null/undefined
    if (value === null || value === undefined || value === '') {
      return '';
    }

    // Chuyển đổi sang number
    let num = typeof value === 'string' ? parseFloat(value) : value;

    // Kiểm tra nếu không phải số hợp lệ
    if (isNaN(num)) {
      return '';
    }

    // Format số với dấu phân cách hàng nghìn và số thập phân
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces
    });
  }
}
