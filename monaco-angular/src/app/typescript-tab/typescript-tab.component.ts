import {Component, OnInit} from '@angular/core';
import {MatTab, MatTabGroup} from "@angular/material/tabs";

@Component({
  selector: 'app-typescript-tab',
  standalone: true,
  imports: [
    MatTabGroup,
    MatTab
  ],
  templateUrl: './typescript-tab.component.html',
  styleUrl: './typescript-tab.component.scss'
})
export class TypescriptTabComponent implements OnInit{

  ngOnInit() {

  }


}
