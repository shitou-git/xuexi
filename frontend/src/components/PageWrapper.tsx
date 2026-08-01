import { useNavigate } from "react-router-dom";

export function BackButton({ label = "返回导航" }: { label?: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/")}
      className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium text-sm shadow-md hover:scale-105 active:scale-95 transition-transform"
    >
      <span className="text-lg">←</span>
      {label}
    </button>
  );
}

export function PageWrapper({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="min-h-screen ultraman-bg md:pl-64 pt-14 md:pt-0">
      <div className="relative z-10 max-w-5xl mx-auto p-4 md:p-8">
        <div className="flex items-center justify-between mb-6">
          {title && (
            <h1 className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
              {title}
            </h1>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
