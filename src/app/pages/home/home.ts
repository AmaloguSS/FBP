import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { sq1core } from '../../../../lib/drawScrambleCore.js';
import { algToHex, invertScramble } from '../../../../lib/parseScramble.js';
import SquanLib from '../../../../lib/squanlib.js';

import { RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  svg1!: SafeHtml;
  svg2!: SafeHtml;

  private sqb = new SquanLib();

  scramble = '/33/12/20/';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {

    const { tlHex, blHex } = algToHex(this.scramble);
    const hex = tlHex + blHex;

    const svg1 = sq1core.getSingleLayerSVG(
      'a11233055677998bb4ddcffe', 300, false, false, 'top'
    );

    const svg2 = sq1core.getSVG(
      sq1core.changeHexToIWant(hex), 300, 100, false, false, false
    );

    this.svg1 = this.sanitizer.bypassSecurityTrustHtml(svg1);
    this.svg2 = this.sanitizer.bypassSecurityTrustHtml(svg2);
  }
}