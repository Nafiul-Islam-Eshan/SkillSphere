
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
      </main>
    </div>
  );
}
/*
 app/(auth)/
        login/page.tsx
        register/page.tsx
        layout.tsx
    /(main)/
         courses/page.tsx
         my-profile/page.tsx
         layout.tsx
         page.tsx       
    /api/auth/[...all]/route.ts
    favicon.ico
    global.css
    layout.tsx
 */