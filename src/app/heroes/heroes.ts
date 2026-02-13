import { Component } from '@angular/core';
import { Hero } from '../hero';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { HeroService } from '../hero-service';
import { MessageService } from '../message-service';

@Component({
  selector: 'app-heroes',
  standalone: false,
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',  
})
export class Heroes {

  selectedHero?: Hero;
  heroes: Hero[]=[];
  constructor(private heroService: HeroService, private messageService: MessageService){  }

  ngOnInit(){
    this.getHeroes();
  }

  getHeroes(){
    this.heroService.getHeroes().subscribe(
      heroes => this.heroes = heroes
    );
    this.messageService.addMessage('Heroes component: Heroes Loaded');
  }

    onSelect(hero: Hero){
      this.selectedHero = hero;
    }
  }
  

