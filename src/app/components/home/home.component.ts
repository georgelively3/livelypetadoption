import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet } from '../../models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="hero-section">
      <div class="container">
        <div class="row">
          <div class="col-lg-8 mx-auto">
            <h1><i class="fas fa-paw me-3"></i>Find Your Perfect Companion</h1>
            <p class="lead">
              Welcome to Lively Pet Adoption! We connect loving families with pets in need of homes.
              Every pet deserves a chance at happiness.
            </p>
            <div class="d-flex gap-3 justify-content-center">
              <a routerLink="/pets" class="btn btn-light btn-lg">
                <i class="fas fa-search me-2"></i>Browse Pets
              </a>
              <a routerLink="/profile" class="btn btn-outline-light btn-lg">
                <i class="fas fa-user me-2"></i>Create Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container py-5">
      <!-- Statistics Section -->
      <div class="row mb-5">
        <div class="col-lg-8 mx-auto text-center">
          <h2 class="mb-4">Making a Difference Together</h2>
          <div class="row">
            <div class="col-md-4 mb-3">
              <div class="stat-card">
                <i class="fas fa-heart text-primary mb-2" style="font-size: 3rem;"></i>
                <h3 class="text-primary">{{ totalPets }}</h3>
                <p class="text-muted">Pets Available</p>
              </div>
            </div>
            <div class="col-md-4 mb-3">
              <div class="stat-card">
                <i class="fas fa-home text-primary mb-2" style="font-size: 3rem;"></i>
                <h3 class="text-primary">500+</h3>
                <p class="text-muted">Successful Adoptions</p>
              </div>
            </div>
            <div class="col-md-4 mb-3">
              <div class="stat-card">
                <i class="fas fa-users text-primary mb-2" style="font-size: 3rem;"></i>
                <h3 class="text-primary">1000+</h3>
                <p class="text-muted">Happy Families</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Featured Pets Section -->
      <div class="row mb-5">
        <div class="col-12 text-center mb-4">
          <h2>Featured Pets</h2>
          <p class="lead text-muted">Meet some of our wonderful pets looking for homes</p>
        </div>
      </div>

      <div class="row">
        <div class="col-lg-4 col-md-6 mb-4" *ngFor="let pet of featuredPets">
          <div class="card pet-card h-100">
            <div class="position-relative">
              <img [src]="pet.thumbnailPhoto" [alt]="pet.name" class="card-img-top" style="height: 250px; object-fit: cover;">
              <div class="heart-icon" 
                   [class.liked]="isFavorite(pet.id)"
                   (click)="toggleFavorite(pet.id)">
                <i [class]="isFavorite(pet.id) ? 'fas fa-heart' : 'far fa-heart'"></i>
              </div>
            </div>
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ pet.name }}</h5>
              <p class="text-muted mb-2">
                <i class="fas fa-info-circle me-1"></i>
                {{ pet.breed }} • {{ pet.age }} {{ pet.age === 1 ? 'year' : 'years' }} old
              </p>
              <p class="card-text flex-grow-1">{{ pet.shortBio }}</p>
              <div class="d-flex justify-content-between align-items-center mt-auto">
                <div class="pet-tags">
                  <span class="badge bg-secondary me-1" *ngIf="pet.goodWithKids">
                    <i class="fas fa-child me-1"></i>Good with kids
                  </span>
                  <span class="badge bg-info" *ngIf="pet.goodWithPets">
                    <i class="fas fa-paw me-1"></i>Good with pets
                  </span>
                </div>
              </div>
              <div class="mt-3">
                <a [routerLink]="['/pet', pet.id]" class="btn btn-primary w-100">
                  <i class="fas fa-eye me-2"></i>View Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-4">
        <a routerLink="/pets" class="btn btn-outline-primary btn-lg">
          <i class="fas fa-th me-2"></i>View All Pets
        </a>
      </div>

      <!-- How It Works Section -->
      <div class="row mt-5 pt-5">
        <div class="col-12 text-center mb-5">
          <h2>How It Works</h2>
          <p class="lead text-muted">Simple steps to find your new best friend</p>
        </div>
      </div>

      <div class="row">
        <div class="col-md-3 text-center mb-4">
          <div class="step-card">
            <div class="step-number">1</div>
            <i class="fas fa-search mb-3" style="font-size: 2rem; color: #8B5A3C;"></i>
            <h5>Browse Pets</h5>
            <p class="text-muted">Search through our available pets and find ones that match your lifestyle.</p>
          </div>
        </div>
        <div class="col-md-3 text-center mb-4">
          <div class="step-card">
            <div class="step-number">2</div>
            <i class="fas fa-user-plus mb-3" style="font-size: 2rem; color: #8B5A3C;"></i>
            <h5>Create Profile</h5>
            <p class="text-muted">Tell us about yourself and what you're looking for in a pet.</p>
          </div>
        </div>
        <div class="col-md-3 text-center mb-4">
          <div class="step-card">
            <div class="step-number">3</div>
            <i class="fas fa-file-alt mb-3" style="font-size: 2rem; color: #8B5A3C;"></i>
            <h5>Apply</h5>
            <p class="text-muted">Submit an adoption application for your chosen pet.</p>
          </div>
        </div>
        <div class="col-md-3 text-center mb-4">
          <div class="step-card">
            <div class="step-number">4</div>
            <i class="fas fa-home mb-3" style="font-size: 2rem; color: #8B5A3C;"></i>
            <h5>Take Home</h5>
            <p class="text-muted">After approval, welcome your new family member home!</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      padding: 20px;
      text-align: center;
    }

    .step-card {
      position: relative;
      padding: 30px 20px;
    }

    .step-number {
      position: absolute;
      top: -15px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #8B5A3C 0%, #A67B5B 100%);
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    }

    .pet-tags .badge {
      font-size: 0.75rem;
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredPets: Pet[] = [];
  totalPets = 0;

  constructor(private petService: PetService) {}

  ngOnInit(): void {
    this.loadFeaturedPets();
    this.loadTotalPets();
  }

  loadFeaturedPets(): void {
    this.petService.getAllPets().subscribe(pets => {
      // Show first 3 pets as featured
      this.featuredPets = pets.slice(0, 3);
    });
  }

  loadTotalPets(): void {
    this.petService.getAllPets().subscribe(pets => {
      this.totalPets = pets.length;
    });
  }

  isFavorite(petId: number): boolean {
    return this.petService.isFavorite(petId);
  }

  toggleFavorite(petId: number): void {
    if (this.isFavorite(petId)) {
      this.petService.removeFromFavorites(petId);
    } else {
      this.petService.addToFavorites(petId);
    }
  }
}