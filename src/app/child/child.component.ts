import { NgFor } from '@angular/common';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  SimpleChange,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';

export interface Root2 {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

export interface Geo {
  lat: string;
  lng: string;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

@Component({
  selector: 'app-child',
  imports: [NgFor],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
  // providers: [HttpClient]
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChildComponent {
  @Input() title: string = 'title';
  @Input() numbers!: number[];

  private previousLength: number = 0; // Track the previous length of the array
  users: Root2[] = [];
  intervalId!: ReturnType<typeof setInterval>;
  private destroy$ = new Subject<void>(); // Create a Subject to signal destruction

  constructor(private cdr: ChangeDetectorRef, private http: HttpClient) {
    // this.cdr.detach();
  }

  ngOnChanges(change: SimpleChange) {
    console.log('ngOnChanges', change);
  }

  ngOnInit() {
    console.log('child');
    setTimeout(() => {
      this.previousLength = this.numbers ? this.numbers.length : 0; // Initialize previousLength
      this.http
        .get<Root2[]>('https://jsonplaceholder.typicode.com/users')
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (res) => {
            console.log('res', res);
            this.users = res;
          },
        });
    }, 4000);

    // this.intervalId = setInterval(() => {
    //   console.log('hi');
    // }, 1000);
  }

  ngDoCheck() {
    console.log('child');
    if (this.numbers && this.numbers.length !== this.previousLength) {
      console.log('Array length changed:', this.numbers);
      this.previousLength = this.numbers.length; // Update previousLength
      // this.cdr.markForCheck(); // Manually trigger change detection
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    console.log('child destroyed');
    clearInterval(this.intervalId);
  }

  logRender() {
    console.log('child template rendered');
    return '';
  }
}
