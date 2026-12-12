import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Set {
  title: string;
  cases: Case[];
}

interface Case {
  name: string;
  scramble: string;
  es: string;
  os: string;
  esd: number;
  osd: number;
}

@Component({
  imports: [],
  selector: 'app-pll-1',
  styleUrl: './pll-1.css',
  templateUrl: './pll-1.html',
})
export class Pll1 implements OnInit{
  
  sets = signal<Set[]>([]);;
  loading = signal(true);

  constructor(private http: HttpClient) {}
  
  ngOnInit(): void {
    this.http.get<Set[]>('/pll1.json').subscribe({
      next: (data) => {
        this.sets.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error cargando casos:', error);
        this.loading.set(false);
      }
    });
  }
}
