export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000')] bg-cover bg-center brightness-[0.2] grayscale" />
      <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/60 to-transparent" />
      
      {/* Decorative Glows */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-secondary/10 blur-[120px] rounded-full animate-pulse" />

      <div className="relative w-full max-w-md p-4 animate-in zoom-in-95 duration-500">
        {children}
      </div>
    </div>
  );
}
