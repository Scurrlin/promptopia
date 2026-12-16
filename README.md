# Promptopia
A full stack app for sharing your favorite AI prompts!

![banner_image](public/assets/images/Promptopia.jpg)

## Technologies Used
* Next.js
* MongoDB
* NextAuth
* TailwindCSS

## Status
Dependencies are up to date as of December 2026 (0 known vulnerabilities). The app isn't connected to any live services. To run it again, use Node 22 and create a `.env` file with:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=
GOOGLE_ID=
GOOGLE_CLIENT_SECRET=
MONGODB_URI=
```

Fill in every value. The build fails if `NEXTAUTH_URL` is blank.
