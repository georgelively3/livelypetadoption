import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet, PetFilter } from '../../models/models';

@Component({
  selector: 'app-pet-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-header">
      <div class="container">
        <h1><i class="fas fa-paw me-3"></i>Available Pets</h1>
        <p class="lead">Find your perfect companion from our loving pets waiting for homes</p>
      </div>
    </div>

    <div class="container py-4">
      <!-- Filter Section -->
      <div class="filter-section">
        <h5 class="mb-3"><i class="fas fa-filter me-2"></i>Filter Pets</h5>
        <div class="row">
          <div class="col-md-2 mb-3">
            <label class="form-label">Type</label>
            <select class="form-select" [(ngModel)]="filter.type" (change)="applyFilters()">
              <option value="all">All</option>
              <option value="dog">Dogs</option>
              <option value="cat">Cats</option>
            </select>
          </div>
          <div class="col-md-2 mb-3">
            <label class="form-label">Size</label>
            <select class="form-select" [(ngModel)]="filter.size" (change)="applyFilters()">
              <option value="all">All Sizes</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
          <div class="col-md-2 mb-3">
            <label class="form-label">Gender</label>
            <select class="form-select" [(ngModel)]="filter.gender" (change)="applyFilters()">
              <option value="all">All</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div class="col-md-2 mb-3">
            <label class="form-label">Min Age</label>
            <input type="number" class="form-control" [(ngModel)]="filter.ageMin" 
                   (input)="applyFilters()" min="0" max="20" placeholder="0">
          </div>
          <div class="col-md-2 mb-3">
            <label class="form-label">Max Age</label>
            <input type="number" class="form-control" [(ngModel)]="filter.ageMax" 
                   (input)="applyFilters()" min="0" max="20" placeholder="20">
          </div>
          <div class="col-md-2 mb-3">
            <label class="form-label">Energy Level</label>
            <select class="form-select" [(ngModel)]="filter.energyLevel" (change)="applyFilters()">
              <option value="all">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
        <div class="row">
          <div class="col-md-6 mb-3">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="goodWithKids" 
                     [(ngModel)]="filter.goodWithKids" (change)="applyFilters()">
              <label class="form-check-label" for="goodWithKids">
                <i class="fas fa-child me-1"></i>Good with Kids
              </label>
            </div>
          </div>
          <div class="col-md-6 mb-3">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="goodWithPets" 
                     [(ngModel)]="filter.goodWithPets" (change)="applyFilters()">
              <label class="form-check-label" for="goodWithPets">
                <i class="fas fa-paw me-1"></i>Good with Other Pets
              </label>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <button class="btn btn-outline-secondary" (click)="clearFilters()">
              <i class="fas fa-undo me-2"></i>Clear All Filters
            </button>
          </div>
        </div>
      </div>

      <!-- Results Summary -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h4>{{ filteredPets.length }} pets found</h4>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-primary" 
                  [class.active]="viewMode === 'grid'" 
                  (click)="viewMode = 'grid'">
            <i class="fas fa-th"></i>
          </button>
          <button class="btn btn-outline-primary" 
                  [class.active]="viewMode === 'list'" 
                  (click)="viewMode = 'list'">
            <i class="fas fa-list"></i>
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="loading">
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <!-- Pet Grid View -->
      <div *ngIf="!loading && viewMode === 'grid'" class="row">
        <div class="col-lg-4 col-md-6 mb-4" *ngFor="let pet of filteredPets">
          <div class="card pet-card h-100">
            <div class="position-relative">
              <img [src]="pet.thumbnailPhoto" [alt]="pet.name" 
                   class="card-img-top" style="height: 250px; object-fit: cover;">
              <div class="heart-icon" 
                   [class.liked]="isFavorite(pet.id)"
                   (click)="toggleFavorite(pet.id)">
                <i [class]="isFavorite(pet.id) ? 'fas fa-heart' : 'far fa-heart'"></i>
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
              <div class="mt-auto">
                <a [routerLink]="['/pet', pet.id]" class="btn btn-primary w-100">
                  <i class="fas fa-eye me-2"></i>View Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pet List View -->
      <div *ngIf="!loading && viewMode === 'list'" class="row">
        <div class="col-12">
          <div class="card mb-3" *ngFor="let pet of filteredPets">
            <div class="row g-0">
              <div class="col-md-3">
                <div class="position-relative">
                  <img [src]="pet.thumbnailPhoto" [alt]="pet.name" 
                       class="img-fluid rounded-start h-100" style="object-fit: cover; min-height: 200px;">
                  <div class="heart-icon" 
                       [class.liked]="isFavorite(pet.id)"
                       (click)="toggleFavorite(pet.id)">
                    <i [class]="isFavorite(pet.id) ? 'fas fa-heart' : 'far fa-heart'"></i>
                  </div>
                </div>
              </div>
              <div class="col-md-9">
                <div class="card-body h-100 d-flex flex-column">
                  <div class="d-flex justify-content-between align-items-start mb-2">
                    <h5 class="card-title mb-0">{{ pet.name }}</h5>
                    <span class="badge bg-primary">{{ pet.type | titlecase }}</span>
                  </div>
                  <p class="text-muted mb-2">
                    <i class="fas fa-info-circle me-1"></i>
                    {{ pet.breed }} • {{ pet.age }} {{ pet.age === 1 ? 'year' : 'years' }} old • {{ pet.gender | titlecase }} • {{ pet.size | titlecase }}
                  </p>
                  <p class="card-text flex-grow-1">{{ pet.description }}</p>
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
                    <span class="badge bg-secondary me-1" *ngIf="pet.goodWithPets">
                      <i class="fas fa-paw me-1"></i>Good with pets
                    </span>
                    <span class="badge bg-primary">
                      <i class="fas fa-battery-three-quarters me-1"></i>{{ pet.energyLevel | titlecase }} energy
                    </span>
                  </div>
                  <div class="d-flex justify-content-between align-items-center">
                    <div class="text-success fw-bold fs-5">
                      <i class="fas fa-dollar-sign"></i>{{ pet.adoptionFee }} adoption fee
                    </div>
                    <a [routerLink]="['/pet', pet.id]" class="btn btn-primary">
                      <i class="fas fa-eye me-2"></i>View Details
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div *ngIf="!loading && filteredPets.length === 0" class="text-center py-5">
        <i class="fas fa-search" style="font-size: 4rem; color: #ccc;"></i>
        <h3 class="mt-3 text-muted">No pets found</h3>
        <p class="text-muted">Try adjusting your filters to see more results.</p>
        <button class="btn btn-primary" (click)="clearFilters()">
          <i class="fas fa-undo me-2"></i>Clear Filters
        </button>
      </div>
    </div>
  `,
  styles: [`
    .pet-tags .badge {
      font-size: 0.75rem;
    }

    .btn.active {
      background-color: var(--bs-primary);
      color: white;
    }

    .pet-details {
      border-top: 1px solid #eee;
      border-bottom: 1px solid #eee;
      padding: 10px 0;
    }
  `]
})
export class PetListComponent implements OnInit {
  pets: Pet[] = [];
  filteredPets: Pet[] = [];
  loading = false;
  viewMode: 'grid' | 'list' = 'grid';
  
  filter: PetFilter = {
    type: 'all',
    size: 'all',
    gender: 'all',
    energyLevel: 'all'
  };

  constructor(private petService: PetService) {}

  ngOnInit(): void {
    this.loadPets();
  }

  loadPets(): void {
    this.loading = true;
    this.petService.getAllPets().subscribe(pets => {
      this.pets = pets;
      this.filteredPets = pets;
      this.loading = false;
    });
  }

  applyFilters(): void {
    this.loading = true;
    this.petService.getFilteredPets(this.filter).subscribe(pets => {
      this.filteredPets = pets;
      this.loading = false;
    });
  }

  clearFilters(): void {
    this.filter = {
      type: 'all',
      size: 'all',
      gender: 'all',
      energyLevel: 'all'
    };
    this.filteredPets = this.pets;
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