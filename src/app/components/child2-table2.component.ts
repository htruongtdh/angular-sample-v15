import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges, Input, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CONFIG, getCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';
import { DATA } from '../helpers/fakeData';
// const cd = CONFIG.forceStrategy != undefined ? CONFIG.forceStrategy : ChangeDetectionStrategy.OnPush;
const cd = ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);
@Component({
  selector: 'app-child2-table2',
  template: `
    <div class="alert alert-info">
      <h2>Child 2: Table 2</h2>

        <div style="
          overflow-y: scroll;
          max-height: 125px;
          background: #ddd;">
          <table class="table table-bordered">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of data; trackBy: trackByFn">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.email }}</td>
                <td>{{ item.age }}</td>
              </tr>
            </tbody>
          </table>
        </div>

      <button class="btn btn-primary" (click)="handleClick()">{{loading ? 'Loading...' : 'Test'}}</button>
    </div>
    {{check()}}
  `,
  changeDetection: cd,
})
export class Child2Table2Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  name = 'Child2_Table2';
  data: any[] = [];
  loading = false;

  constructor(private http: HttpClient, private cd: ChangeDetectorRef) {}

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3(this.name, 'ngOnChanges()', 2, cdStr, '#75abf6');
      log(JSON.stringify(changes), 2, '#75abf6');
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3(this.name, 'ngOnInit()', 2, cdStr, '#75abf6');
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3(this.name, 'ngDoCheck()', 2, cdStr, '#75abf6');
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3(this.name, 'ngAfterContentInit()', 2, cdStr, '#75abf6');
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3(this.name, 'ngAfterContentChecked()', 2, cdStr, '#75abf6');
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3(this.name, 'ngAfterViewInit()', 2, cdStr, '#75abf6');
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3(this.name, 'ngAfterViewChecked()', 2, cdStr, '#75abf6');
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3(this.name, 'ngOnDestroy()', 2, cdStr, '#75abf6');
    }
  }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 2, '#75abf6');

    this.loading = true;

    this.http.get<any[]>('https://northwind.vercel.app/api/categories').subscribe({
      next: (data) => {
        this.data = data;
        this.loading = false;
        this.cd.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  check() {
    if (CONFIG.check) {
      log3(this.name, 'Done update binding!!! ☢️', 2, cdStr, '#75abf6');
    }
    return '';
  }

  trackByFn(index: number, item: any): any { return item.id; }
}
