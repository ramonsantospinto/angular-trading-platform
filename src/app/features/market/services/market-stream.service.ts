import { Injectable } from '@angular/core';

import { interval, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MarketStreamService {
  streamPrice(): Observable<number> {
    let currentPrice = 139;

    return interval(1000).pipe(
      map(() => {
        const variation = (Math.random() - 0.5) * 2;

        currentPrice += variation;

        return Number(currentPrice.toFixed(2));
      }),
    );
  }
}
