import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet } from '../../models/models';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-header">
      <div class="container">
        <h1><i class="fas fa-heart me-3"></i>My Favorite Pets</h1>
        <p class="lead">Keep track of the pets you're interested in adopting</p>
      </div>
    </div>

    <div class="container py-4">
      <!-- Loading State -->
      <div *ngIf="loading" class="loading">
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <!-- Favorites List -->
      <div *ngIf="!loading && favoritePets.length > 0" class="row">
        <div class="col-lg-4 col-md-6 mb-4" *ngFor="let pet of favoritePets">
          <div class="card pet-card h-100">
            <div class="position-relative">
              <img [src]="pet.thumbnailPhoto" [alt]="pet.name" 
                   class="card-img-top" style="height: 250px; object-fit: cover;">
              <div class="heart-icon liked" (click)="removeFromFavorites(pet.id)">
                <i class="fas fa-heart"></i>
              </div>
              <div class="position-absolute top-0 start-0 m-2">
                <span class="badge bg-primary">{{ pet.type | titlecase }}</span>
              </div>
            </div>
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ pet.name }}</h5>
              <p class="text-muted mb-2">
                <i class="fas fa-info-circle me-1"></i>
                {{ pet.breed }} • {{ pet.age }} {{ pet.age === 1 ? 'year' : 'years' }} old • {{ pet.gender | titlecase }}
              </p>
              <p class="card-text flex-grow-1">{{ pet.shortBio }}</p>
              
              <div class="pet-details mb-3">
                <div class="row text-center">
                  <div class="col-4">
                    <small class="text-muted">Size</small>
                    <div class="fw-bold">{{ pet.size | titlecase }}</div>
                  </div>
                  <div class="col-4">
                    <small class="text-muted">Energy</small>
                    <div class="fw-bold">{{ pet.energyLevel | titlecase }}</div>
                  </div>
                  <div class="col-4">
                    <small class="text-muted">Fee</small>
                    <div class="fw-bold text-success">\${{ pet.adoptionFee }}</div>
                  </div>
                </div>
              </div>

              <div class="pet-tags mb-3">
                <span class="badge bg-success me-1" *ngIf="pet.vaccinated">
                  <i class="fas fa-syringe me-1"></i>Vaccinated
                </span>
                <span class="badge bg-info me-1" *ngIf="pet.spayedNeutered">
                  <i class="fas fa-check me-1"></i>Spayed/Neutered
                </span>
                <span class="badge bg-warning me-1" *ngIf="pet.goodWithKids">
                  <i class="fas fa-child me-1"></i>Good with kids
                </span>
                <span class="badge bg-secondary" *ngIf="pet.goodWithPets">
                  <i class="fas fa-paw me-1"></i>Good with pets
                </span>
              </div>

              <div class="d-grid gap-2">
                <a [routerLink]="['/pet', pet.id]" class="btn btn-primary">
                  <i class="fas fa-eye me-2"></i>View Details
                </a>
                <a [routerLink]="['/adopt', pet.id]" class="btn btn-outline-primary">
                  <i class="fas fa-heart me-2"></i>Apply for Adoption
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && favoritePets.length === 0" class="text-center py-5">
        <i class="fas fa-heart-broken text-muted" style="font-size: 4rem;"></i>
        <h3 class="mt-3 text-muted">No Favorite Pets Yet</h3>
        <p class="text-muted mb-4">
          Start browsing our available pets and click the heart icon to add them to your favorites!
        </p>
        <a routerLink="/pets" class="btn btn-primary btn-lg">
          <i class="fas fa-search me-2"></i>Browse Pets
        </a>
      </div>

      <!-- Quick Actions -->
      <div *ngIf="favoritePets.length > 0" class="text-center mt-5">
        <div class="row justify-content-center">
          <div class="col-md-6">
            <div class="card border-primary">
              <div class="card-body">
                <h5 class="card-title text-primary">
                  <i class="fas fa-lightbulb me-2"></i>Ready to Adopt?
                </h5>
                <p class="card-text">
                  Create or update your profile to speed up the adoption process for any of your favorite pets.
                </p>
                <a routerLink="/profile" class="btn btn-primary">
                  <i class="fas fa-user me-2"></i>Manage Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pet-tags .badge {
      font-size: 0.75rem;
    }

    .pet-details {
      border-top: 1px solid #eee;
      border-bottom: 1px solid #eee;
      padding: 10px 0;
    }

    .heart-icon.liked {
      color: #e74c3c;
    }

    .heart-icon:hover {
      transform: scale(1.1);
    }
  `]
})
export class FavoritesComponent implements OnInit {
  favoritePets: Pet[] = [];
  loading = false;

  constructor(private petService: PetService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.loading = true;
    this.petService.getFavoritePets().subscribe(pets => {
      this.favoritePets = pets;
      this.loading = false;
    });
  }

  removeFromFavorites(petId: number): void {
    this.petService.removeFromFavorites(petId);
    this.loadFavorites(); // Reload the list
  }
}