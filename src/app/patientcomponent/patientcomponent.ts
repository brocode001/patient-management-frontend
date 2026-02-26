

import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
export interface Patient {
  id: number;
  name: string;
  email: string;
  address: string;
  dateOfBirth: string;
}
@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patientcomponent.html'
})

export class Patientcomponent {

  // Model directly inside component
 patient: Patient[] =[];

  message: string = '';

  constructor(private http: HttpClient) { }

 trackById(index: number, item: Patient): number {
  return item.id;
}

  // 🔐 LOGIN → GET TOKEN
  // login() {

  //   const body = {
  //     email: "testuser@test.com",
  //     password: "password123"
  //   };

  //   this.http.post<any>(
  //     'http://localhost:4004/auth/login',
  //     body,
  //     {
  //       headers: {
  //         'Content-Type': 'application/json'
  //       }
  //     }
  //   ).subscribe({
  //     next: (response) => {

  //       console.log("Login Response:", response);

  //       // assuming backend returns { token: "...." }
  //       if (response.token) {
  //         localStorage.setItem('token', response.token);
  //         this.message = "Login successful. Token stored.";
  //       } else {
  //         this.message = "Token not found in response.";
  //       }

  //     },
  //     error: (error) => {
  //       console.error(error);
  //       this.message = "Login failed.";
  //     }
  //   });
  // }
// if (!token) {
    //   this.message = "Please login first.";
    //   return;
    // }

    // const headers = new HttpHeaders({
    //   Authorization: `Bearer ${token}`
    // });
// const token = localStorage.getItem('token');
  // 📥 GET REQUEST WITH BEARER TOKEN
  getPatient() {
  this.http.get<Patient[]>('http://localhost:4000/patients')
    .subscribe({
      next: (data) => {
        this.patient = data;
        this.message = "Patient loaded successfully.";
      },
      error: () => {
        this.message = "Unauthorized or server error.";
      }
    });
}

  // 📤 POST REQUEST WITH BEARER TOKEN
  addPatient() {

    const token = localStorage.getItem('token');

    if (!token) {
      this.message = "Please login first.";
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const body = {
      name: "Jox Doe",
      email: "joha173@example.com",
      address: "123 main street",
      dateOfBirth: "1995-09-09"
    };

    this.http.post(
      'http://localhost:8080/api/patients',
      body,
      { headers }
    ).subscribe({
      next: (response: any) => {
        this.patient = response;
        this.message = "Patient added successfully.";
      },
      error: () => {
        this.message = "Failed to add patient.";
      }
    });
  }
}