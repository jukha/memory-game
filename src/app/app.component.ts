import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChildComponent } from './child/child.component';
import { NgIf } from '@angular/common';
import { MemoryGameComponent } from "./memory-game/memory-game.component";
import { CssPreserveComponent } from "./css-preserve/css-preserve.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ChildComponent, NgIf, MemoryGameComponent, CssPreserveComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular-concepts-test';
  childNumbers: number[] = [];
  childVisible = true;

  @ViewChild('child') childComponent!: ChildComponent;

  pushChars() {
    this.childNumbers.push(Math.floor(Math.random() * 100));
    // this.childNumbers = [...this.childNumbers, Math.floor(Math.random() * 100)];
  }

  toggleChildDisplay() {
    this.childVisible = !this.childVisible;
  }

  ngOnInit() {
    console.log('parent');
  }

  changeTitle() {
    this.title = 'new parent title' + Math.floor(Math.random() * 10);
  }
}
