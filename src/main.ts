import { bootstrapApplication, platformBrowser } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { AppModule } from './app/app.module';

platformBrowser().bootstrapModule(AppModule);
