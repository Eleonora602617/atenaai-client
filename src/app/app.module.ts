import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RicercaAiComponent } from "./components/ricerca-ai/ricerca-ai/ricerca-ai.component";

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RicercaAiComponent
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
