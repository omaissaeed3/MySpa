import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAuth, OidcSecurityService } from 'angular-auth-oidc-client';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAuth({
      config: {
  authority: 'https://accounts.google.com',
  redirectUrl: 'http://localhost:4200',
  postLogoutRedirectUri: 'http://localhost:4200',
  clientId: '517158845621-pjt049abdo7e4l20rob2nojhdqfvh4jq.apps.googleusercontent.com',
  scope: 'openid email profile',
  responseType: 'code',
  silentRenew: false,
  useRefreshToken: false,
}

    }),
  ],
}).then(appRef => {
  const oidc = appRef.injector.get(OidcSecurityService);
  oidc.checkAuth().subscribe(result => {
    console.log('CheckAuth result:', result);
  });
});
