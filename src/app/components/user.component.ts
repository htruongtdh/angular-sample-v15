import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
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
      log(`${this.name}[${cdStr}]: ngOnChanges()`, 1, '#fa8c16');
      log(JSON.stringify(changes), 1, '#fa8c16');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log(`${this.name}[${cdStr}]: ngOnInit()`, 1, '#fa8c16');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 1, '#fa8c16');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log(`${this.name}[${cdStr}]: ngAfterContentInit()`, 1, '#fa8c16');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log(`${this.name}[${cdStr}]: ngAfterContentChecked()`, 1, '#fa8c16');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log(`${this.name}[${cdStr}]: ngAfterViewInit()`, 1, '#fa8c16');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log(`${this.name}[${cdStr}]: ngAfterViewChecked()`, 1, '#fa8c16');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log(`${this.name}[${cdStr}]: ngOnDestroy()`, 1, '#fa8c16');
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
      log(`${this.name}[${cdStr}]: check()!!!`, 1, '#fa8c16');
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
