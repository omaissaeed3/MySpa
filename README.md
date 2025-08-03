
#  Angular OIDC SPA Authentication (Google Identity)

This project demonstrates a complete implementation of OpenID Connect (OIDC) authentication for a modern Angular Single Page Application (SPA) using the `angular-auth-oidc-client` package and Google as the OIDC provider.

---

##  Overview

- **Frontend**: Angular (standalone components, no NgModule)
- **Authentication**: Google Identity OIDC (OAuth 2.0 with PKCE)
- **Key Features**:
  - Secure login via Google
  - Session validation using access and ID tokens
  - Display of authenticated user information (name, email)
  - Logout functionality
  - Bootstrap-styled login interface with enhanced UX

---

## 🛠 Setup Guide

### 1. Prerequisites

- Node.js (v18+ recommended)
- Angular CLI (`npm install -g @angular/cli`)
- Google Cloud account with OAuth credentials created

---

### 2. Clone and Install

```bash
git clone https://github.com/your-username/angular-oidc-spa-google.git
cd angular-oidc-spa-google
npm install
```

---

### 3. Create OAuth 2.0 Credentials in Google Cloud

1. Go to: https://console.cloud.google.com/apis/credentials
2. Create a new **OAuth 2.0 Client ID**
   - Application type: *Web Application*
   - Authorized redirect URI: `http://localhost:4200/`
3. Copy the **Client ID**

---

### 4. Update OIDC Config in `main.ts`

```ts
provideAuth({
  config: {
    authority: 'https://accounts.google.com',
    clientId: '<your-google-client-id>',
    redirectUrl: 'http://localhost:4200/',
    postLogoutRedirectUri: 'http://localhost:4200/',
    scope: 'openid email profile',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
  }
})
```

---

### 5. Run Your App

```bash
ng serve
```

Navigate to: [http://localhost:4200](http://localhost:4200)

---

## Application UI

- Login page with enhanced CSS
- Google popup for secure authentication
- Display user name/email after login
- JSON viewer for raw user claims
- Logout button with session clearance

---

##  Testing Tips

- Use incognito mode to avoid cached credentials
- Ensure time is synchronized across your device and Google’s server
- Confirm redirect URI matches exactly in Google Console

---

##  References

- Johnson, K. (2022, April 4). How to implement OpenID Connect for single-page applications. *Security*. https://www.techtarget.com/searchsecurity/feature/How-to-implement-OpenID-Connect-for-single-page-applications
- OWASP Foundation. (2021, November 4). *OAuth 2 0 and OpenID Connect for Single Page Applications Philippe De Ryck* [Video]. YouTube. https://www.youtube.com/watch?v=XoBtUn4XczU
- WSO2. (2020, October 21). *Building a Single Page Application with OIDC authentication #Identityin15* [Video]. YouTube. https://www.youtube.com/watch?v=HPneV0xpm8U

---
