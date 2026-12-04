import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';

import { appConfig } from './app.config';

// Sert seulement au prérendu, pendant la construction : le CV est écrit en entier dans index.html, le site reste statique.
export const configServeur: ApplicationConfig = mergeApplicationConfig(appConfig, { providers: [provideServerRendering()] });
