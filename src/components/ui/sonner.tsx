import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      position="top-center"
      visibleToasts={3}
      expand={false}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-slate-900/95 group-[.toaster]:backdrop-blur-xl group-[.toaster]:text-foreground group-[.toaster]:border-white/10 group-[.toaster]:shadow-2xl group-[.toaster]:rounded-2xl group-[.toaster]:p-3.5 group-[.toaster]:sm:p-4 group-[.toaster]:border",
          description: "group-[.toast]:text-muted-foreground/90 group-[.toast]:text-xs group-[.toast]:mt-1",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:font-display group-[.toast]:font-bold group-[.toast]:text-xs group-[.toast]:rounded-xl group-[.toast]:px-3 group-[.toast]:py-1.5 group-[.toast]:shadow-md group-[.toast]:active:scale-95 group-[.toast]:transition-transform",
          cancelButton: "group-[.toast]:bg-white/10 group-[.toast]:text-muted-foreground group-[.toast]:text-xs group-[.toast]:rounded-xl group-[.toast]:px-2.5 group-[.toast]:py-1",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
