import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SirioCardComponent, SirioCardHeaderComponent, SirioCardTitleComponent, SirioTagComponent, SirioCardBodyComponent, SirioCardSubtitleComponent, SirioCardTextComponent, SirioCardSignatureComponent, SirioTitleBarComponent, SirioFooterComponent } from 'ngx-sirio-lib';
import { AppRoutingModule } from "src/app/app-routing.module";

@Component({
  selector: 'app-ricerca-ai',
  standalone: true,
  imports: [CommonModule, SirioCardComponent, SirioCardHeaderComponent, SirioCardTitleComponent, SirioTagComponent, SirioCardBodyComponent, SirioCardSubtitleComponent, SirioCardTextComponent, SirioCardSignatureComponent, AppRoutingModule, SirioTitleBarComponent, SirioFooterComponent],
  templateUrl: './ricerca-ai.component.html',
  styleUrls: ['./ricerca-ai.component.scss']
})
export class RicercaAiComponent {

 
urlCardLink: string = '../../usage-quickstart/library-setup';

}
