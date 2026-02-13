import { Component } from '@angular/core';
import { Hero } from '../hero';
import { HeroService } from '../hero-service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  heroes: Hero[]=[];
  constructor(private heroService: HeroService){

  }

  ngOnInit(){
    this.getHeroes();
  }

  getHeroes(){
    this.heroService.getHeroes().subscribe(
      heroes => this.heroes = heroes.slice(1,5)
    );
  }
}
