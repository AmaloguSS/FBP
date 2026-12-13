import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { sq1core } from '../../../../lib/drawScrambleCore.js';
import { algToHex, invertScramble } from '../../../../lib/parseScramble.js';

import SquanLib from '../../../../lib/squanlib.js';

interface Case {
  name: string;
  scramble: string;
  es: string;
  os: string;
  esd: number;
  osd: number;
  svg?: SafeHtml;
}

interface Set {
  title: string;
  cases: Case[];
}

@Component({
  selector: 'app-pll-1',
  imports: [],
  templateUrl: './pll-1.html',
  styleUrl: './pll-1.css',
})
export class Pll1 implements OnInit {

  sets = signal<Set[]>([]);
  loading = signal(true);

  private sqb = new SquanLib();

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) { }

  openSet = signal<string[]>([]);

  toggleSet(title: string) {
    this.openSet.update(current =>
      current.includes(title)
        ? current.filter(t => t !== title)
        : [...current, title]
    );
  }

  ngOnInit(): void {
    this.http.get<Set[]>('/pll1.json').subscribe({
      next: (data) => {

        const setsWithSVG = data.map(set => ({
          ...set,

          cases: set.cases.map(item => {

            // 1. Decodificar el scramble
            const scramble = decodeURIComponent(item.scramble);

            // 2. Convertir scramble a HEX
            const { tlHex, blHex } = algToHex(invertScramble(this.sqb.unkarnify(scramble)));
            const hex = tlHex + blHex;

            // 3. Generar SVG
            const svg = sq1core.getSingleLayerSVG(
              hex,
              500,
              false,
              false
            );

            // 4. Guardar SVG
            return {
              ...item,
              svg: this.sanitizer.bypassSecurityTrustHtml(svg)
            };
          })
        }));

        this.sets.set(setsWithSVG);
        this.openSet.set(setsWithSVG.map(set => set.title));
        this.loading.set(false);
      },

      error: (err) => {
        console.error('Error cargando los casos:', err);
        this.loading.set(false);
      }
    });
  }
}