import { cn } from "@/lib/utils";
import { Dialog as Primitive } from "@base-ui/react/dialog";

function Dialog({ ...props }: Primitive.Root.Props) {
  return <Primitive.Root {...props} />;
}

function DialogTrigger({ ...props }: Primitive.Trigger.Props) {
  return <Primitive.Trigger {...props} />;
}

function DialogContent({
  className,
  children,
  ...props
}: Primitive.Popup.Props & {
  showCloseButton?: boolean;
}) {
  return (
    <Primitive.Portal>
      {/*

      I really fucking want to add this to it
      bg-black/10 supports-backdrop-filter:backdrop-blur-xs
      
      */}
      <Primitive.Backdrop className="fixed inset-0 isolate z-50" />
      <Primitive.Popup
        className={cn(
          "bg-white text-black shadow-[0_0_40px_4px_rgba(0,0,0,0.3)] shadow-black flex flex-col max-w-[calc(100%-2rem)] gap-4 rounded-xl p-4 sm:max-w-xl fixed top-1/2 left-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2 outline-none",
          className,
        )}
        {...props}
      >
        {children}
      </Primitive.Popup>
    </Primitive.Portal>
  );
}

export { Dialog, DialogTrigger, DialogContent };
