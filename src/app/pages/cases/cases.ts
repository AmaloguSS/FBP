import { Component, OnInit, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LucideListFilter } from '@lucide/angular';

interface Case {
  name: string;
  subname: string;
  image: string;
  solution: string;
  ops: number;
}

@Component({
  imports: [LucideListFilter],
  selector: 'app-cases',
  styleUrl: './cases.css',
  templateUrl: './cases.html',
})

export class Cases implements OnInit {

  cases = signal<Case[]>([]);
  loading = signal(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Case[]>('/cases.json').subscribe({
      next: (data) => {
        this.cases.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error cargando casos:', error);
        this.loading.set(false);
      }
    });
  }

  sops = signal<number | null>(null);

  filteredCases = computed(() => {
    const selected = this.sops();

    if (selected === null) {
      return this.cases();
    }

    return this.cases().filter(item => item.ops === selected);
  });
}