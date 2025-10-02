import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PetListComponent } from './components/pet-list/pet-list.component';
import { PetDetailComponent } from './components/pet-detail/pet-detail.component';
import { ProfileComponent } from './components/profile/profile.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { AdoptionApplicationComponent } from './components/adoption-application/adoption-application.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'pets', component: PetListComponent },
  { path: 'pet/:id', component: PetDetailComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'adopt/:petId', component: AdoptionApplicationComponent },
  { path: '**', redirectTo: '' }
];