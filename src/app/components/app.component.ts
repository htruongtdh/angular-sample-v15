import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr, getFullCDStr } from '../helpers/config';
import { log, log3 } from '../helpers/log.helper';

const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
// const cd = ChangeDetectionStrategy.Default;

const cdStr = getCDStr(cd);
const cdFullStr = getFullCDStr(cd);

@Component({
  selector: 'app-root',
  template: `
    {{check()}}

    <h1>Hello, World! {{timeoutCounter}}</h1>
    <button class="btn btn-secondary" (click)="handleClick()" [disabled]="loading">
      {{loading ? 'Loading...' : 'Test'}}
    </button>
    <hr>

    <div class="container">
      <div class="row">
        <!-- <div class="col" style="background-color: #b9b7ff;">
          <app-child3></app-child3>
        </div>  -->

        <!-- <div class="col" style="background-color: #75da89;">
          <app-user></app-user>
        </div> -->
        <!-- <div class="col" style="background-color: #f7b3b3;">
          <app-child1></app-child1>
        </div> -->
        <div class="col" style="background-color: #b9b7ff;">
          <app-child2></app-child2>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; padding: 20px}`],
  changeDetection: cd,
})
export class AppComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  title = 'my-app';
  increment = 0;
  timeoutCounter = 0;
  loading = false;

  constructor() {
    console.log('APP CONSTRUCTOR');
   }

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log3('App', 'ngOnChanges()', 0, cdStr);
      log(JSON.stringify(changes), 0);
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log3('App', 'ngOnInit()', 0, cdStr);
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log3('App', 'ngDoCheck()', 0, cdStr);
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log3('App', 'ngAfterContentInit()', 0, cdStr);
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log3('App', 'ngAfterContentChecked()', 0, cdStr);
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log3('App', 'ngAfterViewInit()', 0, cdStr);
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log3('App', 'ngAfterViewChecked()', 0, cdStr);
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log3('App', 'ngOnDestroy()', 0, cdStr);
    }
  }

  handleClick() {
    this.increment++;
    log(`App${cdFullStr}: clicked`, 0);

    // this.loading = true;

    // setTimeout(() => {
    //   console.log('\n======================================================================================================================================================================================\n\n\n');
    //   console.log(`%cApp[${cdStr}]: setTimeout callback`, 'font-weight: bold;');
    //   this.timeoutCounter++;
    //   this.loading = false;
    //   // this.cdRef.markForCheck();
    // }, 1000);
  }
  
  check() {
    if (CONFIG.check) {
      log3('App', 'Done update binding!!! ☢️', 0, cdStr);
    }
    return '';
  }
}


