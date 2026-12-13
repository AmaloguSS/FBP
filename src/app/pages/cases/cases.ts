
import { Component, OnInit, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LucideListFilter } from '@lucide/angular';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { sq1core } from '../../../../lib/drawScrambleCore.js';
import { algToHex, invertScramble } from '../../../../lib/parseScramble.js';

import SquanLib from '../../../../lib/squanlib.js';

interface Case {
  name: string;
  subname: string;
  image: string;
  solution: string;
  ops: number;
  svg?: SafeHtml;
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

  private sqb = new SquanLib();

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.http.get<Case[]>('/cases.json').subscribe({
      next: (data) => {

        const casesWithSVG = data.map(item => {
          const { tlHex, blHex } = algToHex(invertScramble(this.sqb.unkarnify(item.solution)));
          const hex = tlHex + blHex;

          const svg = sq1core.getSVG(
            sq1core.changeHexToIWant(hex),
            300,
            25,
            false,
            false,
            false
          );

          return {
            ...item,
            svg: this.sanitizer.bypassSecurityTrustHtml(svg)
          };
        });

        this.cases.set(casesWithSVG);
        this.loading.set(false);
      },

      error: (error) => {
        console.error('Error cargando casos:', error);
        this.loading.set(false);
      }
    });
  }

  // Filtro por cantidad de operaciones
  sops = signal<number | null>(null);

  filteredCases = computed(() => {
    const selected = this.sops();

    if (selected === null) {
      return this.cases();
    }

    return this.cases().filter(item => item.ops === selected);
  });
}
