import { Injectable } from '@angular/core';
import { Hero } from './hero';
import { HEROES } from './mock-heroes';
import { Observable, of } from 'rxjs';
import { MessageService } from './message-service';
import { HttpClient } from '@angular/common/http';
import { catchError, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private apiUrl = 'http://localhost:5016/api/heroes/getheroes';
  private apiUrl2 = 'http://localhost:5016/api/Heroes/getHero/';
  heroes: any;//Hero[]=[];
  constructor(private messageService: MessageService, 
        private httpClient: HttpClient){

  }
  
  getHeroes(): Observable<Hero[]> {
    this.messageService.addMessage('HeroService: fetching heroes');

    return this.httpClient.get<Hero[]>(this.apiUrl).pipe(
      tap(() => this.messageService.addMessage('HeroService: heroes fetched')),
      catchError((error) => {
        console.error('Error fetching heroes:', error);
        // return an empty array on error
        return of([]);
      })
    );
  }
 

  getHero(id: number): Observable<Hero | undefined> {
  const url = `${this.apiUrl2}${id}`;

  return this.httpClient.get<Hero>(url).pipe(
    tap(() => this.messageService.addMessage(`HeroService: fetched hero id=${id}`)),
    catchError(error => {
      console.error('Error fetching hero:', error);
      this.messageService.addMessage(`HeroService: error fetching hero id=${id}`);
      return of(undefined);
    })
  );
}
}
