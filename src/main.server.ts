import { type BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { configServeur } from './app/app.config.server';

const bootstrap = (contexte: BootstrapContext) => bootstrapApplication(AppComponent, configServeur, contexte);

export default bootstrap;
