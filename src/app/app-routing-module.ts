import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Heroes } from './heroes/heroes';
import { HeroDetail } from './hero-detail/hero-detail';
import { Dashboard } from './dashboard/dashboard';

const routes: Routes = [
  {path:'heroes', component: Heroes},
  {path:'detail/:id', component: HeroDetail},
  {path: 'dashboard', component: Dashboard},
  {path: '', redirectTo: '/dashboard', pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
