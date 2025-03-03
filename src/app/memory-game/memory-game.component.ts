import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-memory-game',
  imports: [NgFor],
  templateUrl: './memory-game.component.html',
  styleUrl: './memory-game.component.css',
})
export class MemoryGameComponent {
  input = [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6];
  faceValue!: number;
  prevElement!: HTMLElement | null;
  disableClick = false;
  alreadyVisited: HTMLElement[] = []; // Track if user tries to reselect already active element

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

  generateArray() {}

  reset() {}
}
