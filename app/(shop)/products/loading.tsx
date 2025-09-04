export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex h-screen w-full items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex items-center space-x-2">
        <div
          className="h-3 w-3 rounded-full bg-primary animate-pulse-loader"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="h-3 w-3 rounded-full bg-primary animate-pulse-loader"
          style={{ animationDelay: "0.2s" }}
        />
        <div
          className="h-3 w-3 rounded-full bg-primary animate-pulse-loader"
          style={{ animationDelay: "0.4s" }}
        />
      </div>
    </div>
  );
}
