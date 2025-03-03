import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-memory-game',
  imports: [NgFor],
  templateUrl: './memory-game.component.html',
  styleUrl: './memory-game.component.css',
})
export class MemoryGameComponent {
  input = [1, 2, 3, 4, 5, 6, 7, 8]; // Original input array
  faceValue!: number;
  prevElement!: HTMLElement | null;
  disableClick = false;
  alreadyVisited: HTMLElement[] = [];
  gameArray: number[] = [];

  ngOnInit() {
    this.generateArray();
  }

  makeCardActive(element: HTMLElement, faceValue: number) {
    const isVisitedElement = this.alreadyVisited.find(
      (el) => el.dataset['facevalue'] === faceValue.toString()
    );

    if (isVisitedElement) return;

    if (!this.disableClick) {
      element.classList.add('active');
      if (!this.prevElement) {
        this.prevElement = element;
      } else {
        this.disableClick = true;
        setTimeout(() => {
          if (this.prevElement) {
            if (
              this.prevElement.dataset['facevalue'] !== faceValue.toString()
            ) {
              this.prevElement.classList.remove('active');
              element.classList.remove('active');
            } else {
              this.alreadyVisited.push(this.prevElement, element);
            }
          }
          this.disableClick = false;
          this.prevElement = null;
        }, 1000);
      }
    }
  }

  generateArray() {
    this.gameArray = [...this.input, ...this.input];
    this.shuffleArray();
  }

  shuffleArray() {
    for (let i = this.gameArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      console.log('i', i, 'j', j);
      [this.gameArray[i], this.gameArray[j]] = [
        this.gameArray[j],
        this.gameArray[i],
      ]; // Swap
    }
  }

  reset() {
    document.querySelectorAll('.active').forEach((element) => {
      element.classList.remove('active');
    });

    setTimeout(() => {
      this.alreadyVisited = [];
      this.prevElement = null;
      this.disableClick = false;
      this.gameArray = [];
      this.generateArray(); // Regenerate & shuffle cards
    }, 800);
  }
}
