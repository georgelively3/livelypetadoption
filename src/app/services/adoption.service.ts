import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { AdoptionApplication } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AdoptionService {
  private baseUrl = 'http://localhost:3000/api';
  private applications: AdoptionApplication[] = [];

  constructor(private http: HttpClient) {
    // Load applications from localStorage
    const savedApplications = localStorage.getItem('adoptionApplications');
    if (savedApplications) {
      this.applications = JSON.parse(savedApplications);
    }
  }

  submitApplication(applicationData: Omit<AdoptionApplication, 'id' | 'status' | 'submittedAt'>): Observable<AdoptionApplication> {
    // In production, this would be: return this.http.post<AdoptionApplication>(`${this.baseUrl}/applications`, applicationData);
    
    const newApplication: AdoptionApplication = {
      ...applicationData,
      id: Date.now(), // Simple ID generation for demo
      status: 'pending',
      submittedAt: new Date()
    };

    this.applications.push(newApplication);
    localStorage.setItem('adoptionApplications', JSON.stringify(this.applications));

    return of(newApplication);
  }

  getApplicationById(id: number): Observable<AdoptionApplication | undefined> {
    // In production, this would be: return this.http.get<AdoptionApplication>(`${this.baseUrl}/applications/${id}`);
    const application = this.applications.find(app => app.id === id);
    return of(application);
  }

  getApplicationsByUser(userId: number): Observable<AdoptionApplication[]> {
    // In production, this would be: return this.http.get<AdoptionApplication[]>(`${this.baseUrl}/applications/user/${userId}`);
    const userApplications = this.applications.filter(app => app.userId === userId);
    return of(userApplications);
  }

  getApplicationsByPet(petId: number): Observable<AdoptionApplication[]> {
    // In production, this would be: return this.http.get<AdoptionApplication[]>(`${this.baseUrl}/applications/pet/${petId}`);
    const petApplications = this.applications.filter(app => app.petId === petId);
    return of(petApplications);
  }

  updateApplicationStatus(id: number, status: AdoptionApplication['status'], notes?: string): Observable<AdoptionApplication> {
    // In production, this would be: return this.http.put<AdoptionApplication>(`${this.baseUrl}/applications/${id}/status`, { status, notes });
    
    const application = this.applications.find(app => app.id === id);
    if (application) {
      application.status = status;
      if (notes) {
        application.notes = notes;
      }
      localStorage.setItem('adoptionApplications', JSON.stringify(this.applications));
      return of(application);
    }
    
    throw new Error('Application not found');
  }
}